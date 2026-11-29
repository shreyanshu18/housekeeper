import { spokenForms } from "./owners";

/**
 * A spoken answer to a yes-or-no question ("Book the gas?", "Delete Buy milk?"), in
 * English or Hinglish. A family member's name is an answer too: "give it to Mum".
 */
export type Answer =
  | { readonly kind: "yes" }
  | { readonly kind: "no" }
  | { readonly kind: "name"; readonly name: string }
  | { readonly kind: "unknown" };

const NO = /\b(?:no|nope|nah|nahi|nahin|not now|later|keep it|keep|cancel|don'?t|stop|leave it)\b/i;
const YES = /\b(?:yes|yeah|yep|yup|sure|ok|okay|haan|han|ha|ji|theek hai|thik hai|do it|go ahead|book it|delete it|delete|please)\b/i;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function classifyAnswer(said: string, members: readonly string[] = []): Answer {
  const text = said.trim().toLowerCase();
  if (text.length === 0) {
    return { kind: "unknown" };
  }
  for (const member of members) {
    for (const form of spokenForms(member)) {
      if (new RegExp(`\\b${escapeRegExp(form.toLowerCase())}\\b`).test(text)) {
        return { kind: "name", name: member };
      }
    }
  }
  // "No" first, so "no, don't delete" is not read as a yes because of "delete".
  if (NO.test(text)) {
    return { kind: "no" };
  }
  if (YES.test(text)) {
    return { kind: "yes" };
  }
  return { kind: "unknown" };
}
