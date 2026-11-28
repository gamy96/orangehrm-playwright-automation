/** Read a required environment variable or fail with a clear, secret-free message. */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and set it ` +
        `(or define it as a GitHub Actions secret).`,
    );
  }
  return value;
}

/** Short unique suffix so every run creates independent test data. */
export function uniqueSuffix(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
}

/** String of a given length, used for boundary testing. */
export function longString(length: number, char = 'a'): string {
  return char.repeat(length);
}
