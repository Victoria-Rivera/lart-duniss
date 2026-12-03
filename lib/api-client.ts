const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:9090";

export function guardarSesion(token: string, usuario?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const tokenLimpio = token.replace(/^Bearer\s+/i, "").replace(/^"|"$/g, "").trim();
  localStorage.setItem("token", tokenLimpio);
  if (usuario) {
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }
}

export function obtenerToken(): string | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("token");
  if (!raw) return null;
  const limpio = raw.replace(/^Bearer\s+/i, "").replace(/^"|"$/g, "").trim();
  return limpio || null;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  requiereAuth = true
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (requiereAuth) {
    const token = obtenerToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch (err) {
    throw new Error(
      err instanceof Error
        ? `Error de red o CORS al conectar con ${API_BASE_URL}${endpoint}: ${err.message}`
        : "Error de red o CORS al conectar con el servidor."
    );
  }

  const rawText = await response.text();

  if (!response.ok) {
    if (rawText) {
      try {
        const parsedError = JSON.parse(rawText);
        const mensaje =
          parsedError.message ||
          parsedError.error ||
          parsedError.mensaje ||
          rawText;
        throw new Error(String(mensaje));
      } catch (e) {
        if (e instanceof Error && e.message !== rawText) {
          throw e;
        }
        throw new Error(rawText);
      }
    }
    throw new Error(`Error HTTP ${response.status}`);
  }

  if (response.status === 204 || !rawText) {
    return {} as T;
  }

  try {
    return JSON.parse(rawText) as T;
  } catch {
    return { mensaje: rawText } as T;
  }
}

export interface SesionActiva {
  autenticado: boolean;
  username: string;
  rol: string;
}

export function obtenerSesionActual(): SesionActiva {
  if (typeof window === "undefined") {
    return { autenticado: false, username: "", rol: "" };
  }

  const token = obtenerToken();
  if (!token) {
    return { autenticado: false, username: "", rol: "" };
  }

  try {
    const base64Payload = token.split(".")[1];
    const jsonPayload = atob(
      base64Payload.replace(/-/g, "+").replace(/_/g, "/")
    );
    const payload = JSON.parse(jsonPayload);

    const rolCrudo =
      payload.rol ||
      payload.role ||
      (Array.isArray(payload.roles) ? payload.roles[0] : "") ||
      (Array.isArray(payload.authorities) ? payload.authorities[0] : "") ||
      "CLIENTE";

    const rolNormalizado = String(rolCrudo)
      .replace("ROLE_", "")
      .toUpperCase();

    return {
      autenticado: true,
      username: payload.sub || payload.username || "Usuario",
      rol: rolNormalizado,
    };
  } catch {
    return { autenticado: true, username: "Usuario", rol: "CLIENTE" };
  }
}

export function cerrarSesion() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}