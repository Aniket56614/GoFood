import { getApiUrl } from "./api";

const AUTH_STORAGE_KEY = "gofood_auth";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

interface AuthSession {
  token: string;
  user: AuthUser;
}

interface AuthPayload {
  token?: unknown;
  user?: unknown;
  message?: unknown;
  resetToken?: unknown;
  resetPath?: unknown;
  expiresAt?: unknown;
}

const dispatchAuthUpdated = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("auth-updated"));
  }
};

const readAuthPayload = async (response: Response): Promise<AuthPayload> => {
  try {
    return (await response.json()) as AuthPayload;
  } catch (error) {
    return {};
  }
};

const getErrorMessage = (payload: AuthPayload, fallbackMessage: string) => {
  return typeof payload.message === "string" ? payload.message : fallbackMessage;
};

const isValidAuthUser = (value: unknown): value is AuthUser => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const user = value as Record<string, unknown>;
  return typeof user.id === "string" && typeof user.name === "string" && typeof user.email === "string";
};

const saveSession = (session: AuthSession) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  dispatchAuthUpdated();
};

export const getStoredSession = (): AuthSession | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const storedSession = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!storedSession) {
    return null;
  }

  try {
    const parsedSession = JSON.parse(storedSession) as Partial<AuthSession>;

    if (typeof parsedSession.token !== "string" || !isValidAuthUser(parsedSession.user)) {
      logout();
      return null;
    }

    return {
      token: parsedSession.token,
      user: parsedSession.user,
    };
  } catch (error) {
    logout();
    return null;
  }
};

export const getUser = () => getStoredSession()?.user ?? null;

export const getAuthToken = () => getStoredSession()?.token ?? null;

export const getAuthHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const isLoggedIn = () => Boolean(getAuthToken());

export const logout = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  dispatchAuthUpdated();
};

const handleAuthResponse = async (response: Response, fallbackMessage: string) => {
  const payload = await readAuthPayload(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload, fallbackMessage));
  }

  if (typeof payload.token !== "string" || !isValidAuthUser(payload.user)) {
    throw new Error("Unexpected response from the server.");
  }

  saveSession({
    token: payload.token,
    user: payload.user,
  });

  return payload.user;
};

export const loginUser = async (email: string, password: string) => {
  const response = await fetch(getApiUrl("/api/auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return handleAuthResponse(response, "Unable to log in right now.");
};

export const registerUser = async (name: string, email: string, password: string) => {
  const response = await fetch(getApiUrl("/api/auth/register"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  return handleAuthResponse(response, "Unable to create your account right now.");
};

export const requestPasswordReset = async (email: string) => {
  const response = await fetch(getApiUrl("/api/auth/forgot-password"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const payload = await readAuthPayload(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(payload, "Unable to start password reset right now."));
  }

  return {
    message:
      typeof payload.message === "string"
        ? payload.message
        : "If an account exists with that email, a reset link is ready.",
    resetToken: typeof payload.resetToken === "string" ? payload.resetToken : null,
    resetPath: typeof payload.resetPath === "string" ? payload.resetPath : null,
    expiresAt: typeof payload.expiresAt === "string" ? payload.expiresAt : null,
  };
};

export const resetPassword = async (email: string, token: string, password: string) => {
  const response = await fetch(getApiUrl("/api/auth/reset-password"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, token, password }),
  });

  return handleAuthResponse(response, "Unable to reset your password right now.");
};

export const refreshCurrentUser = async () => {
  const existingSession = getStoredSession();

  if (!existingSession) {
    return null;
  }

  const response = await fetch(getApiUrl("/api/auth/me"), {
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      logout();
    }
    return null;
  }

  const payload = (await readAuthPayload(response)) as { user?: unknown };

  if (!isValidAuthUser(payload.user)) {
    logout();
    return null;
  }

  saveSession({
    token: existingSession.token,
    user: payload.user,
  });

  return payload.user;
};
