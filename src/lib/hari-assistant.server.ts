import { answerFromPortfolio, knowledgeBrief, recruiterSummary } from "@/lib/chat-fallback";
import { isSuggestionChip, normalizePrompt } from "@/lib/chat-public";

type Turn = { role: "user" | "assistant"; content: string };

type ProviderId = "xai" | "gemini" | "groq" | "openrouter";

type Provider = {
  id: ProviderId;
  env: string;
  modelEnv: string;
  defaultModel: string;
  style: "openai" | "gemini";
  url: string;
};

const PROVIDERS: Provider[] = [
  {
    id: "xai",
    env: "XAI_API_KEY",
    modelEnv: "XAI_MODEL",
    defaultModel: "grok-4.5",
    style: "openai",
    url: "https://api.x.ai/v1/chat/completions",
  },
  {
    id: "gemini",
    env: "GEMINI_API_KEY",
    modelEnv: "GEMINI_MODEL",
    defaultModel: "gemini-2.5-flash",
    style: "gemini",
    url: "https://generativelanguage.googleapis.com/v1beta/models",
  },
  {
    id: "groq",
    env: "GROQ_API_KEY",
    modelEnv: "GROQ_MODEL",
    defaultModel: "llama-3.3-70b-versatile",
    style: "openai",
    url: "https://api.groq.com/openai/v1/chat/completions",
  },
  {
    id: "openrouter",
    env: "OPENROUTER_API_KEY",
    modelEnv: "OPENROUTER_MODEL",
    defaultModel: "meta-llama/llama-3.3-70b-instruct:free",
    style: "openai",
    url: "https://openrouter.ai/api/v1/chat/completions",
  },
];

const MAX_OUTPUT_TOKENS = 400;
const MAX_MESSAGE_CHARS = 800;
const MAX_TURNS = 12;
const REQUEST_TIMEOUT_MS = 12_000;
const MINUTE_LIMIT = 12;
const DAY_LIMIT = 60;
const CHIP_TTL_MS = 10 * 60 * 1000;
const HEALTH_TTL_MS = 10 * 60 * 1000;

const hits = new Map<string, number[]>();
const chipCache = new Map<string, { at: number; reply: string; provider: ProviderId; model: string }>();
let healthCache: { at: number; ttl: number; body: HealthBody } | null = null;

type ChatMode = "live" | "offline";

export type ChatPayload = {
  ok: true;
  reply: string;
  mode: ChatMode;
  provider: ProviderId | null;
  model: string | null;
  notice?: string;
  limited?: boolean;
};

type HealthBody = {
  provider: ProviderId | null;
  keyPresent: boolean;
  model: string | null;
  test: "ok" | "fail" | "offline";
  configured: ProviderId[];
  fallback: "portfolio";
};

function clean(value: string | undefined) {
  const text = value?.trim();
  return text ? text : "";
}

function redact(text: string) {
  return text
    .replace(/xai-[A-Za-z0-9_-]{6,}/g, "[redacted]")
    .replace(/sk-[A-Za-z0-9_-]{6,}/g, "[redacted]")
    .replace(/AIza[0-9A-Za-z_-]{6,}/g, "[redacted]")
    .replace(/key=[^&\s]+/gi, "key=[redacted]")
}

function configured() {
  return PROVIDERS.filter((provider) => clean(process.env[provider.env]));
}

function queue() {
  const force = clean(process.env.CHAT_PROVIDER).toLowerCase();
  const ready = configured();
  if (!force) return ready;
  const match = PROVIDERS.find((provider) => provider.id === force);
  if (!match || !clean(process.env[match.env])) return [];
  return [match];
}

function modelFor(provider: Provider, primary: boolean) {
  const specific = clean(process.env[provider.modelEnv]);
  if (specific) return specific;
  if (primary) {
    const shared = clean(process.env.CHAT_MODEL);
    if (shared) return shared;
  }
  return provider.defaultModel;
}

function systemPrompt() {
  return [
    "You are the portfolio assistant for Hari Vignesh L. Speak in the third person about Hari.",
    "Use only the knowledge brief. Never invent employers, dates, metrics, skills, awards, projects or personal facts.",
    "If the brief does not contain the answer, say so and point to his email or LinkedIn.",
    "Do not claim an InternEzy internship. Do not pretend to be Hari.",
    "Keep the reply under 150 words.",
    "When the question is about hiring, internships, a resume or contact, end with one short call to action: download the resume or email him.",
    `Email ${"lharivignesh1@gmail.com"}. Phone +91 88703 80083.`,
    "",
    "KNOWLEDGE BRIEF",
    knowledgeBrief(),
  ].join("\n");
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const raw = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  return raw.slice(0, 80) || "local";
}

function rateLimit(ip: string): "ok" | "minute" | "day" {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < 86_400_000);
  const inMinute = recent.filter((stamp) => now - stamp < 60_000).length;
  if (inMinute >= MINUTE_LIMIT) {
    hits.set(ip, recent);
    return "minute";
  }
  if (recent.length >= DAY_LIMIT) {
    hits.set(ip, recent);
    return "day";
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    const oldest = hits.keys().next().value;
    if (oldest) hits.delete(oldest);
  }
  return "ok";
}

const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/;

export function isOriginAllowed(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "same-site" || site === "none") return true;
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  if (LOCAL_HOST.test(parsed.host)) return true;
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
    .split(",")[0]
    .trim();
  if (host && parsed.host === host) return true;
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const ref = new URL(referer);
      if (LOCAL_HOST.test(ref.host) || (host && ref.host === host)) return true;
    } catch {
      /* ignore malformed referer */
    }
  }
  const allowed = clean(process.env.CHAT_ALLOWED_ORIGINS)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return allowed.some((item) => item === origin || item === parsed.host);
}

function corsHeaders(request: Request) {
  const origin = request.headers.get("origin");
  const headers = new Headers();
  headers.set("vary", "origin");
  if (origin && isOriginAllowed(request)) {
    headers.set("access-control-allow-origin", origin);
  }
  headers.set("access-control-allow-methods", "GET, POST, OPTIONS");
  headers.set("access-control-allow-headers", "content-type, accept");
  headers.set("access-control-max-age", "600");
  return headers;
}

function json(request: Request, body: unknown, status = 200) {
  const headers = corsHeaders(request);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");
  return new Response(JSON.stringify(body), { status, headers });
}

function offline(reply: string, notice?: string, limited?: boolean): ChatPayload {
  return { ok: true, reply, mode: "offline", provider: null, model: null, notice, limited };
}

function parseTurns(input: unknown): { messages: Turn[] } | { error: string } {
  if (!input || typeof input !== "object" || !("messages" in input)) {
    return { error: "Send a question about Hari to continue." };
  }
  const raw = (input as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { error: "Write a question first." };
  }
  if (raw.length > MAX_TURNS) {
    return { error: "This conversation is long. Clear the chat and ask again." };
  }
  const messages: Turn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return { error: "That message could not be read." };
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return { error: "That message could not be read." };
    }
    const text = content.replace(/\s+/g, " ").trim();
    if (!text) return { error: "Write a question first." };
    if (text.length > MAX_MESSAGE_CHARS) {
      return { error: `Please keep each message under ${MAX_MESSAGE_CHARS} characters.` };
    }
    messages.push({ role, content: text });
  }
  if (messages[messages.length - 1]?.role !== "user") {
    return { error: "Ask a question to continue." };
  }
  return { messages };
}

async function callOpenAI(provider: Provider, model: string, messages: Turn[], probe: boolean) {
  const key = clean(process.env[provider.env]);
  const headers: Record<string, string> = {
    "content-type": "application/json",
    authorization: `Bearer ${key}`,
  };
  if (provider.id === "openrouter") {
    headers["http-referer"] = "https://hari-vignesh.vercel.app";
    headers["x-title"] = "Hari Vignesh Portfolio";
  }
  const response = await fetch(provider.url, {
    method: "POST",
    headers,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    body: JSON.stringify({
      model,
      temperature: probe ? 0 : 0.2,
      max_tokens: probe ? 16 : MAX_OUTPUT_TOKENS,
      messages: probe
        ? [{ role: "user", content: "Reply with the single word OK." }]
        : [{ role: "system", content: systemPrompt() }, ...messages],
    }),
  });
  if (!response.ok) {
    console.error(`[chat] ${provider.id} HTTP ${response.status}`);
    throw new Error(`${provider.id} ${response.status}`);
  }
  const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const reply = body.choices?.[0]?.message?.content?.trim() ?? "";
  if (!reply) throw new Error(`${provider.id} empty`);
  return reply;
}

async function callGemini(provider: Provider, model: string, messages: Turn[], probe: boolean) {
  const key = clean(process.env[provider.env]);
  const contents = probe
    ? [{ role: "user", parts: [{ text: "Reply with the single word OK." }] }]
    : messages.map((turn) => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.content }],
      }));
  const response = await fetch(`${provider.url}/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": key,
    },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      body: JSON.stringify({
        contents,
        systemInstruction: probe ? undefined : { parts: [{ text: systemPrompt() }] },
        generationConfig: { temperature: probe ? 0 : 0.2, maxOutputTokens: probe ? 16 : MAX_OUTPUT_TOKENS },
      }),
    },
  );
  if (!response.ok) {
    console.error(`[chat] gemini HTTP ${response.status}`);
    throw new Error(`gemini ${response.status}`);
  }
  const body = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const reply = body.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim() ?? "";
  if (!reply) throw new Error("gemini empty");
  return reply;
}

async function callProvider(provider: Provider, model: string, messages: Turn[], probe: boolean) {
  if (provider.style === "gemini") return callGemini(provider, model, messages, probe);
  return callOpenAI(provider, model, messages, probe);
}

async function liveReply(messages: Turn[], probe: boolean) {
  const list = queue();
  let lastError = "no-provider";
  for (let index = 0; index < list.length; index += 1) {
    const provider = list[index];
    const model = modelFor(provider, index === 0);
    try {
      const reply = await callProvider(provider, model, messages, probe);
      return { reply, provider: provider.id, model };
    } catch (error) {
      lastError = error instanceof Error ? error.message : "failed";
      console.error(`[chat] ${provider.id} failed: ${redact(lastError)}`);
    }
  }
  return { error: lastError };
}

function cachedChip(question: string) {
  if (!isSuggestionChip(question)) return null;
  const key = normalizePrompt(question);
  const hit = chipCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CHIP_TTL_MS) {
    chipCache.delete(key);
    return null;
  }
  return hit;
}

function storeChip(question: string, value: { reply: string; provider: ProviderId; model: string }) {
  if (!isSuggestionChip(question)) return;
  chipCache.set(normalizePrompt(question), { at: Date.now(), ...value });
}

export async function answerChat(messages: Turn[]): Promise<ChatPayload> {
  const question = messages[messages.length - 1]?.content ?? "";
  if (/recruiter quick answer/i.test(question)) {
    const primary = queue()[0];
    return {
      ok: true,
      reply: recruiterSummary(),
      mode: primary ? "live" : "offline",
      provider: primary?.id ?? null,
      model: null,
    };
  }
  const cached = cachedChip(question);
  if (cached) {
    return { ok: true, reply: cached.reply, mode: "live", provider: cached.provider, model: cached.model };
  }
  if (queue().length === 0) {
    return offline(answerFromPortfolio(question));
  }
  const live = await liveReply(messages, false);
  if ("reply" in live && live.reply) {
    storeChip(question, { reply: live.reply, provider: live.provider, model: live.model });
    return { ok: true, reply: live.reply, mode: "live", provider: live.provider, model: live.model };
  }
  console.error("[chat] all providers failed; using portfolio fallback");
  return offline(answerFromPortfolio(question), "Live AI is unavailable, so this answer comes from Hari’s portfolio.");
}

function sse(request: Request, payload: ChatPayload) {
  const headers = corsHeaders(request);
  headers.set("content-type", "text/event-stream; charset=utf-8");
  headers.set("cache-control", "no-cache, no-transform");
  headers.set("x-accel-buffering", "no");
  const encoder = new TextEncoder();
  const parts = payload.reply.split(/(\s+)/);
  const stream = new ReadableStream({
    start(controller) {
      for (const delta of parts) {
        if (!delta) continue;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta })}\n\n`));
      }
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            done: true,
            mode: payload.mode,
            provider: payload.provider,
            model: payload.model,
            notice: payload.notice ?? null,
            limited: Boolean(payload.limited),
          })}\n\n`,
        ),
      );
      controller.close();
    },
  });
  return new Response(stream, { status: 200, headers });
}

export function preflight(request: Request) {
  if (!isOriginAllowed(request)) {
    return json(request, { ok: false, error: "This chat only answers on Hari’s own site." }, 403);
  }
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function handleChatRequest(request: Request) {
  try {
    if (!isOriginAllowed(request)) {
      return json(request, { ok: false, error: "This chat only answers on Hari’s own site." }, 403);
    }
    let body: unknown;
    try {
      body = await request.json();
    } catch (error) {
      console.error("[chat] bad json", error instanceof Error ? error.message : "parse");
      const payload = offline("Send a short question about Hari’s work, skills or how to contact him.");
      return json(request, payload);
    }
    const parsed = parseTurns(body);
    if ("error" in parsed) {
      return json(request, offline(parsed.error));
    }
    const limit = rateLimit(clientIp(request));
    if (limit !== "ok") {
      const notice =
        limit === "minute"
          ? "Too many questions this minute. Here is an answer from Hari’s portfolio — try the live assistant again shortly."
          : "The daily question limit for this network is reached. Here is an answer from Hari’s portfolio.";
      const payload = offline(answerFromPortfolio(parsed.messages[parsed.messages.length - 1].content), notice, true);
      return respond(request, body, payload);
    }
    const payload = await answerChat(parsed.messages);
    return respond(request, body, payload);
  } catch (error) {
    console.error("[chat] unexpected", error instanceof Error ? redact(error.message) : "error");
    return json(request, offline(answerFromPortfolio("who is Hari")));
  }
}

function wantsStream(request: Request, body: unknown) {
  const accept = request.headers.get("accept") || "";
  const flag = Boolean(body && typeof body === "object" && "stream" in body && (body as { stream?: unknown }).stream === true);
  return flag || accept.includes("text/event-stream");
}

function respond(request: Request, body: unknown, payload: ChatPayload) {
  if (wantsStream(request, body)) return sse(request, payload);
  return json(request, payload);
}

export async function handleHealthRequest(request: Request) {
  try {
    if (!isOriginAllowed(request)) {
      return json(request, { ok: false, error: "Forbidden" }, 403);
    }
    const list = queue();
    const names = configured().map((provider) => provider.id);
    const primary = list[0];
    if (!primary) {
      const body: HealthBody = {
        provider: null,
        keyPresent: false,
        model: null,
        test: "offline",
        configured: names,
        fallback: "portfolio",
      };
      return json(request, body);
    }
    const model = modelFor(primary, true);
    const probe = new URL(request.url).searchParams.get("probe") !== "0";
    if (!probe) {
      const body: HealthBody = {
        provider: primary.id,
        keyPresent: true,
        model,
        test: "ok",
        configured: names,
        fallback: "portfolio",
      };
      return json(request, body);
    }
    if (healthCache && healthCache.body.provider === primary.id && Date.now() - healthCache.at < healthCache.ttl) {
      return json(request, healthCache.body);
    }
    const live = await liveReply([], true);
    const body: HealthBody = {
      provider: ("provider" in live ? live.provider : primary.id) ?? null,
      keyPresent: true,
      model: ("model" in live ? live.model : model) ?? null,
      test: "reply" in live ? "ok" : "fail",
      configured: names,
      fallback: "portfolio",
    };
    if (body.test === "ok") healthCache = { at: Date.now(), ttl: HEALTH_TTL_MS, body };
    else healthCache = { at: Date.now(), ttl: 60_000, body };
    return json(request, body);
  } catch (error) {
    console.error("[chat] health", error instanceof Error ? redact(error.message) : "error");
    return json(request, {
      provider: null,
      keyPresent: false,
      model: null,
      test: "fail",
      configured: [],
      fallback: "portfolio",
    });
  }
}
