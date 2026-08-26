import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema/auth-schema";
import {
  getAuthAllowedHosts,
  getAuthFallbackUrl,
  getAuthTrustedOrigins,
} from "@/lib/auth-config";

const authFallbackUrl = getAuthFallbackUrl();

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
    },
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
          },
        }
      : {}),
  },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: {
    allowedHosts: getAuthAllowedHosts(),
    fallback: authFallbackUrl ?? "http://localhost:3000",
    protocol: process.env.NODE_ENV === "production" ? "https" : "auto",
  },
  trustedOrigins: getAuthTrustedOrigins(),
  rateLimit: {
    storage: "database",
  },
  advanced: {
    trustedProxyHeaders: true,
  },
  plugins: [nextCookies()],
});
