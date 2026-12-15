/** Shared with the browser. No secrets. */

export const CHAT_CHIPS = [
  "Why should we hire Hari?",
  "Show his best projects",
  "Is he available for internships?",
  "Download resume",
  "Book a call / email him",
  "Watch Hari's intro",
] as const;

export const RECRUITER_PROMPT =
  "Give a recruiter quick answer: skills, best projects, CGPA, availability and contact.";

export function normalizePrompt(text: string) {
  return text.replace(/\s+/g, " ").trim().toLowerCase();
}

export function isSuggestionChip(text: string) {
  const key = normalizePrompt(text);
  if (key === normalizePrompt(RECRUITER_PROMPT)) return true;
  return CHAT_CHIPS.some((chip) => normalizePrompt(chip) === key);
}
