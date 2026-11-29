/**
 * Where to go after signing in or up. Only paths inside this app are allowed, so a
 * crafted link cannot send someone to another site.
 */
export function safeNext(value: string | null, fallback: string): string {
  if (value === null || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }
  return value;
}
