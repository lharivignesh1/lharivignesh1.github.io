import { answerFromPortfolio } from "@/lib/chat-fallback";
import { CHAT_CHIPS, RECRUITER_PROMPT } from "@/lib/chat-public";
import { Check, Copy, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type Turn = { role: "user" | "assistant"; content: string };
type Mode = "live" | "offline";

const STORAGE_KEY = "hvl-assistant";

function readHistory(): Turn[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved) as Turn[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
      .slice(-12);
  } catch {
    return [];
  }
}

function writeHistory(messages: Turn[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-12)));
  } catch {
    /* private mode or a full disk — the chat still works */
  }
}

function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

async function readSse(response: Response, onDelta: (text: string) => void) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("no-body");
  const decoder = new TextDecoder();
  let buffer = "";
  let reply = "";
  let mode: Mode = "live";
  let notice = "";
  while (true) {
    const step = await reader.read();
    if (step.done) break;
    buffer += decoder.decode(step.value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";
    for (const frame of frames) {
      const line = frame.split("\n").find((item) => item.startsWith("data:"));
      if (!line) continue;
      const payload = JSON.parse(line.slice(5).trim()) as {
        delta?: string;
        done?: boolean;
        mode?: Mode;
        notice?: string | null;
      };
      if (payload.delta) {
        reply += payload.delta;
        onDelta(reply);
      }
      if (payload.done) {
        if (payload.mode === "offline" || payload.mode === "live") mode = payload.mode;
        notice = payload.notice || "";
      }
    }
  }
  if (!reply) throw new Error("empty");
  return { reply, mode, notice };
}

export function Assistant() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [offline, setOffline] = useState(false);
  const [copied, setCopied] = useState(-1);
  const [messages, setMessages] = useState<Turn[]>([]);
  const [typed, setTyped] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const skipType = useRef(false);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    setMessages(readHistory());
  }, []);

  useEffect(() => {
    if (messages.length) writeHistory(messages);
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, typed]);

  useEffect(() => {
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant" || streaming) {
      if (!streaming) setTyped("");
      return;
    }
    if (skipType.current) {
      skipType.current = false;
      setTyped(last.content);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(last.content);
      return;
    }
    const parts = last.content.split(/(\s+)/);
    let index = 0;
    setTyped("");
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(parts.slice(0, index).join(""));
      if (index >= parts.length) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [messages, streaming]);

  useEffect(() => {
    if (!open) return;
    field.current?.focus();
    const narrow = window.matchMedia("(max-width: 720px)").matches;
    const previous = document.body.style.overflow;
    if (narrow) document.body.style.overflow = "hidden";
    const launchEl = launch.current;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    fetch("/api/chat/health?probe=0")
      .then((response) => response.json())
      .then((data: { keyPresent?: boolean }) => {
        if (data && data.keyPresent === false) setOffline(true);
      })
      .catch(() => {
        /* health is optional; a later answer still updates the badge */
      });
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      launchEl?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    if (!viewport || !panel.current) return;
    const apply = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      panel.current?.style.setProperty("--kb", `${inset}px`);
    };
    viewport.addEventListener("resize", apply);
    viewport.addEventListener("scroll", apply);
    apply();
    return () => {
      viewport.removeEventListener("resize", apply);
      viewport.removeEventListener("scroll", apply);
    };
  }, [open]);

  function trapTab(event: KeyboardEvent) {
    if (event.key !== "Tab" || !panel.current) return;
    const nodes = [...panel.current.querySelectorAll<HTMLElement>("button, textarea, a[href]")].filter(
      (node) => !node.hasAttribute("disabled"),
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    const history = [...messagesRef.current, { role: "user" as const, content }].slice(-12);
    setMessages(history);
    setDraft("");
    setError("");
    setNotice("");
    setPending(true);
    setStreaming(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({ messages: history, stream: true }),
      });
      const type = response.headers.get("content-type") || "";
      if (!response.ok && !type.includes("application/json") && !type.includes("text/event-stream")) {
        throw new Error("status");
      }
      if (type.includes("text/event-stream")) {
        setMessages((current) => [...current, { role: "assistant", content: "" }]);
        const result = await readSse(response, (partial) => {
          setMessages((current) => {
            const next = current.slice();
            const last = next[next.length - 1];
            if (last?.role === "assistant") next[next.length - 1] = { role: "assistant", content: partial };
            return next;
          });
        });
        setOffline(result.mode === "offline");
        setNotice(result.notice);
        skipType.current = true;
        setMessages((current) => {
          const next = current.slice();
          const last = next[next.length - 1];
          if (last?.role === "assistant") next[next.length - 1] = { role: "assistant", content: result.reply };
          else next.push({ role: "assistant", content: result.reply });
          return next.slice(-12);
        });
        return;
      }
      const data = (await response.json()) as {
        reply?: string;
        mode?: Mode;
        notice?: string;
        error?: string;
      };
      if (!data.reply) throw new Error(data.error || "empty");
      setOffline(data.mode === "offline");
      setNotice(data.notice || "");
      setMessages((current) => [...current, { role: "assistant" as const, content: data.reply as string }].slice(-12));
    } catch {
      const localReply = answerFromPortfolio(text);
      setOffline(true);
      setNotice("Offline mode · answered from Hari's portfolio data.");
      setMessages((current) =>
        [...current, { role: "assistant" as const, content: localReply }].slice(-12),
      );
    } finally {
      setPending(false);
      setStreaming(false);
    }
  }

  function clearChat() {
    setMessages([]);
    setError("");
    setNotice("");
    setTyped("");
    clearHistory();
  }

  async function copyReply(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      window.setTimeout(() => setCopied(-1), 1200);
    } catch {
      setNotice("Copy is blocked in this browser. Select the reply instead.");
    }
  }

  const showSuggestions = messages.length === 0;

  return (
    <div className="assistant">
      {open ? (
        <section
          ref={panel}
          className="assistant-panel glass"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onKeyDown={trapTab}
        >
          <header>
            <div>
              <strong id={titleId}>Hari's AI Assistant</strong>
              <span>{offline ? "Offline mode · answers from the portfolio" : "Answers from his resume and portfolio only."}</span>
            </div>
            {offline ? <em className="offline-pill">offline mode</em> : null}
            <button className="icon-btn" type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </header>
          <div className="assistant-log" ref={scroller} aria-live="polite">
            {messages.length === 0 ? (
              <p className="assistant-hello">Ask a recruiter question, or pick a suggestion. Hari’s facts only — nothing invented.</p>
            ) : null}
            {messages.map((item, index) => {
              const isLastAssistant = item.role === "assistant" && index === messages.length - 1;
              const text = isLastAssistant && !streaming && typed ? typed : item.content;
              return (
                <div key={`${item.role}-${index}`} className={item.role === "user" ? "bubble-row me" : "bubble-row"}>
                  <p className={item.role === "user" ? "bubble me" : "bubble"}>{text}</p>
                  {item.role === "assistant" && item.content ? (
                    <button className="copy-btn" type="button" onClick={() => copyReply(item.content, index)}>
                      {copied === index ? <Check size={12} /> : <Copy size={12} />}
                      {copied === index ? "Copied" : "Copy"}
                    </button>
                  ) : null}
                </div>
              );
            })}
            {pending && !streaming ? (
              <p className="bubble typing" aria-label="Assistant is typing">
                <i />
                <i />
                <i />
              </p>
            ) : null}
            {pending && streaming && messages[messages.length - 1]?.role !== "assistant" ? (
              <p className="bubble typing" aria-label="Assistant is typing">
                <i />
                <i />
                <i />
              </p>
            ) : null}
            {notice ? <p className="assistant-error">{notice}</p> : null}
            {error ? (
              <p className="assistant-error">
                {error}{" "}
                <button
                  type="button"
                  onClick={() => {
                    const last = [...messages].reverse().find((item) => item.role === "user");
                    if (last) void send(last.content);
                  }}
                >
                  Retry
                </button>
              </p>
            ) : null}
          </div>
          {showSuggestions ? (
            <div className="assistant-suggestions">
              <button type="button" onClick={() => send(RECRUITER_PROMPT)}>
                <Sparkles size={12} /> Recruiter quick-answer
              </button>
              {CHAT_CHIPS.map((item) => (
                <button key={item} type="button" onClick={() => send(item)}>
                  {item}
                </button>
              ))}
            </div>
          ) : null}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <textarea
              ref={field}
              rows={2}
              value={draft}
              placeholder="Ask about Hari…"
              aria-label="Message Hari's AI Assistant"
              maxLength={800}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(draft);
                }
              }}
            />
            <div className="assistant-actions">
              <button className="btn" type="button" onClick={clearChat} disabled={!messages.length && !error}>
                Clear
              </button>
              <button className="btn primary" type="submit" disabled={pending || !draft.trim()}>
                <Send size={14} /> Send
              </button>
            </div>
          </form>
        </section>
      ) : null}
      <button
        ref={launch}
        className="assistant-launch"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span>{open ? "Close" : "Hari's AI Assistant"}</span>
      </button>
    </div>
  );
}
