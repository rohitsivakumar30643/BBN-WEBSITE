const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8081";

export interface RegisterPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  username: string;
  idNo: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface LoginPayload {
  usernameOrEmail: string;
  password: string;
}

async function postJson<TResponse>(
  path: string,
  body: unknown
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data as TResponse;
}

export function registerUser(payload: RegisterPayload) {
  return postJson<{ message: string }>("/auth/register", payload);
}

export function loginUser(payload: LoginPayload) {
  return postJson<Record<string, unknown>>("/auth/login", payload);
}