export type Integration = {
  id: number;
  driver: string;
  name: string;
  endpoint?: string | null;
  authType: "oauth2" | "apiKey" | "none";
  token?: string | null;
  refreshToken?: string | null;
  scopes?: string[] | null;
  active: boolean;
  lastStatus?: "OK" | "FAIL" | "DEGRADED" | "UNKNOWN" | null;
  lastCheckedAt?: string | null;
  expiresAt?: string | null;
  note?: string | null;
  tags?: string[] | null;
  metadata?: Record<string, any> | null;
};

export type HealthcheckResult = {
  status: "OK" | "FAIL" | "DEGRADED" | "UNKNOWN";
  latencyMs?: number;
  reason?: string | null;
  checkedAt: string;
};

export type TestCallResult = {
  status: "OK" | "FAIL";
  request: { method: string; url: string };
  response: { status: number; headers?: Record<string, string> };
  logs?: string[];
};

export type DriverSchema = {
  $id: string;
  name: string;
  icon?: string;
  auth: { type: "oauth2" | "apiKey" | "none"; flows?: string[]; scopesPreset?: string[]; authorizeUrl?: string; tokenUrl?: string; apiBase?: string };
  fields: Array<{ key: string; label: string; type: "text" | "password" | "url" | "select"; required?: boolean; default?: string; help?: string }>;
  healthcheck: { recipe: RecipeStep[] };
  test?: { recipe: RecipeStep[] };
};
export type RecipeStep = {
  name: string;
  request: { method: "GET" | "POST" | "PATCH" | "DELETE"; url: string; headers?: Record<string, string>; body?: any };
  expect: { status: number; headers?: string[] };
};