/**
 * Splits one spoken sentence into separate tasks. "Remind Rohan to buy milk, and
 * Mum has Dadi's medicine at eight" becomes two tasks. A plain "and" inside a
 * task ("bread and butter") is kept.
 */
const TASK_BOUNDARY = /(?:,\s*and\s+|;\s*|\.\s+|\s+and\s+(?=(?:remind|tell|give|book|buy|pay|call|take|ask|order|send)\b))/i;

export function splitSentence(sentence: string): string[] {
  return sentence
    .split(TASK_BOUNDARY)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}
