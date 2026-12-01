import "dotenv/config";
import { z } from "zod";

const isRailwayDeployment = Boolean(
  process.env.RAILWAY_SERVICE_NAME ||
  process.env.RAILWAY_PROJECT_ID ||
  process.env.RAILWAY_DEPLOYMENT_ID,
);

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default(isRailwayDeployment ? "production" : "development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  API_PREFIX: z.string().regex(/^\/[a-zA-Z0-9]+(?:[\/_-][a-zA-Z0-9]+)*$/).default("/api/v1"),
  DATABASE_URL: z.string().trim().url().refine((value) => {
    const protocol = new URL(value).protocol;
    return protocol === "postgresql:" || protocol === "postgres:";
  }, "DATABASE_URL must be a PostgreSQL connection URL."),
  REDIS_URL: z.string().optional(),
  JWT_ACCESS_SECRET: z.string().optional(),
  JWT_REFRESH_SECRET: z.string().optional(),
  JWT_ACCESS_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/).default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/).default("7d"),
  CORS_ORIGINS: z.string().optional(),
  DEMO_MODE: z.enum(["true", "false"]).default("true").transform((value) => value === "true"),
  DEMO_LOGIN_ENABLED: z.enum(["true", "false"]).default("true").transform((value) => value === "true"),
  DEFAULT_DELIVERY_FEE: z.coerce.number().int().nonnegative().default(30),
  FREE_DELIVERY_THRESHOLD: z.coerce.number().int().nonnegative().default(499),
  MINIMUM_ORDER_AMOUNT: z.coerce.number().int().nonnegative().default(99),
  TAX_RATE_BPS: z.coerce.number().int().min(0).max(10000).default(0),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment configuration: ${z.prettifyError(parsed.error)}`);
}

const values = parsed.data;
const isProduction = isRailwayDeployment || values.NODE_ENV === "production";

if (isProduction && values.DEMO_MODE) {
  throw new Error("DEMO_MODE must be false in production.");
}
if (isProduction && values.DEMO_LOGIN_ENABLED) {
  throw new Error("DEMO_LOGIN_ENABLED must be false in production.");
}
if (isProduction && !values.CORS_ORIGINS?.trim()) {
  throw new Error("CORS_ORIGINS must be configured in production.");
}
if (isProduction && ["localhost", "127.0.0.1", "::1", "[::1]"].includes(new URL(values.DATABASE_URL).hostname)) {
  throw new Error("DATABASE_URL must use a reachable production database, not localhost.");
}
const developmentSecret = "local-development-only-change-this-secret-32chars";

if (
  isProduction &&
  (!values.JWT_ACCESS_SECRET || values.JWT_ACCESS_SECRET.length < 32 ||
    !values.JWT_REFRESH_SECRET || values.JWT_REFRESH_SECRET.length < 32)
) {
  throw new Error("JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must each be at least 32 characters in production.");
}

export const env = {
  ...values,
  NODE_ENV: isProduction ? "production" as const : values.NODE_ENV,
  CORS_ORIGINS: values.CORS_ORIGINS ?? "http://localhost:8081",
  JWT_ACCESS_SECRET: values.JWT_ACCESS_SECRET ?? developmentSecret,
  JWT_REFRESH_SECRET: values.JWT_REFRESH_SECRET ?? `${developmentSecret}-refresh`,
  corsOrigins: new Set(
    (values.CORS_ORIGINS ?? "http://localhost:8081")
      .split(",").map((origin) => origin.trim()).filter(Boolean),
  ),
};
