/**
 * Chrome can end a sentence at a pause, so "tell Dadi to" and "take the medicine" arrive
 * as two results. A fragment that is very short, or ends with a word that needs more after
 * it, is held briefly so the next part can join it.
 */

const HANGING_END = /\b(?:to|at|and|for|the|a|an|on|by|with|ko|ke|liye|baje)$/i;
const SHORT_FRAGMENT_WORDS = 2;

export function needsMoreWords(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return false;
  }
  const words = trimmed.split(/\s+/).length;
  return words <= SHORT_FRAGMENT_WORDS || HANGING_END.test(trimmed);
}
