/**
 * Rules for an account name and password. They match the server's rules, so the
 * form can explain a problem before anything is sent. No email is needed.
 */
export const USERNAME_MIN = 3;
export const USERNAME_MAX = 20;
export const PASSWORD_MIN = 6;
export const PASSWORD_MAX = 128;

const USERNAME_PATTERN = /^[a-z0-9_]+$/;

/** The name as it is stored: trimmed and lower case, so "Papa" and "papa" are one account. */
export function normaliseUsername(input: string): string {
  return input.trim().toLowerCase();
}

/** Returns a message for the person, or null when the name is fine. */
export function usernameProblem(input: string): string | null {
  const name = normaliseUsername(input);
  if (name.length === 0) {
    return "Choose a name for your account.";
  }
  if (name.length < USERNAME_MIN || name.length > USERNAME_MAX) {
    return `Use ${USERNAME_MIN} to ${USERNAME_MAX} characters.`;
  }
  if (!USERNAME_PATTERN.test(name)) {
    return "Use only letters, numbers and underscores.";
  }
  return null;
}

export function passwordProblem(password: string): string | null {
  if (password.length < PASSWORD_MIN) {
    return `Use at least ${PASSWORD_MIN} characters.`;
  }
  if (password.length > PASSWORD_MAX) {
    return `Use no more than ${PASSWORD_MAX} characters.`;
  }
  return null;
}
