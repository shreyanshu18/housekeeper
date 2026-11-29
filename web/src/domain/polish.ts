/**
 * Cleans what the speech recogniser (or the keyboard) produced before it is understood:
 * drops spoken fillers ("um", "okay so"), writes times as "7pm", and capitalises the start.
 * Names and words are never changed.
 */

const LEADING_FILLERS = /^(?:(?:um+|uh+|hmm+|er+|ah+|okay|ok|so|hey)\b[,.!?]*\s*)+/i;
const DIGIT_MERIDIEM = /(\d)\s?([ap])\.?\s?m\.?(?=\W|$)/gi;

export function polishUtterance(raw: string): string {
  let text = raw.replace(/\s+/g, " ").trim();
  text = text.replace(LEADING_FILLERS, "");
  text = text.replace(DIGIT_MERIDIEM, (_match, digit: string, half: string) => `${digit}${half.toLowerCase()}m`);
  text = text.replace(/\s+([,.!?])/g, "$1").replace(/[.!?]+$/, "");
  if (text.length === 0) {
    return "";
  }
  return text.charAt(0).toUpperCase() + text.slice(1);
}

