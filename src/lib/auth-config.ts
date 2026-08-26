const LOCAL_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"];

function normalizeOrigin(value: string | undefined): string | undefined {
  if (!value) return undefined;

  try {
    return new URL(value).origin;
  } catch {
    try {
      return new URL(`https://${value}`).origin;
    } catch {
      return undefined;
    }
  }
}

function hostFromOrigin(origin: string | undefined): string | undefined {
  if (!origin) return undefined;

  try {
    return new URL(origin).host;
  } catch {
    return undefined;
  }
}

export function getAuthFallbackUrl(): string | undefined {
  return (
    normalizeOrigin(process.env.BETTER_AUTH_URL) ??
    normalizeOrigin(process.env.NEXT_PUBLIC_BETTER_AUTH_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeOrigin(process.env.VERCEL_URL)
  );
}

export function getAuthAllowedHosts(): string[] {
  const hosts = new Set(["localhost", "127.0.0.1", "*.vercel.app"]);

  for (const origin of [
    getAuthFallbackUrl(),
    normalizeOrigin(process.env.BETTER_AUTH_URL),
    normalizeOrigin(process.env.NEXT_PUBLIC_BETTER_AUTH_URL),
  ]) {
    const host = hostFromOrigin(origin);
    if (host) hosts.add(host);
  }

  for (const host of process.env.BETTER_AUTH_ALLOWED_HOSTS?.split(",") ?? []) {
    const trimmed = host.trim();
    if (trimmed) hosts.add(trimmed);
  }

  return [...hosts];
}

export function getAuthTrustedOrigins(): string[] {
  const origins = new Set<string>(LOCAL_ORIGINS);

  for (const origin of [
    getAuthFallbackUrl(),
    normalizeOrigin(process.env.BETTER_AUTH_URL),
    normalizeOrigin(process.env.NEXT_PUBLIC_BETTER_AUTH_URL),
  ]) {
    if (origin) origins.add(origin);
  }

  origins.add("https://*.vercel.app");

  for (const origin of process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(",") ??
    []) {
    const trimmed = origin.trim();
    if (trimmed) origins.add(trimmed);
  }

  return [...origins];
}
