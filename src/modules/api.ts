import type { ApiResponse } from "./apiResponse.interface";
import type { ZodType } from "zod";

export const PORT = 3000;
export const BASE_URL = `http://localhost:${PORT}/api`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorMessage(body: unknown): string | undefined {
  if (!isRecord(body)) {
    return undefined;
  }
  if (isRecord(body.error) && typeof body.error.message === "string") {
    return body.error.message;
  }
  return typeof body.message === "string" ? body.message : undefined;
}

async function request<T>(endpoint: string,options: RequestInit,fallbackMessage: string,): Promise<ApiResponse<T>> {
  let response: Response;
  try {
    const headers = new Headers(options.headers);
    const token = localStorage.getItem("access_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    response = await fetch(`${BASE_URL}/${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Impossible de joindre le serveur. Vérifie ta connexion.");
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error(`Réponse invalide du serveur (HTTP ${response.status}).`);
  }
  if (!response.ok || (isRecord(body) && body.success === false)) {
    throw new Error(
      getErrorMessage(body) ?? `${fallbackMessage} (HTTP ${response.status}).`,
    );
  }
  if (isRecord(body) && "error" in body) {
    throw new Error(
      getErrorMessage(body) ?? `${fallbackMessage} (HTTP ${response.status}).`,
    );
  }
  return body as ApiResponse<T>;
}

function jsonOptions(method: "POST" | "PUT" | "DELETE", data: unknown) {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };
}

export const get = <T>(endpoint: string): Promise<ApiResponse<T>> =>
  request<T>(endpoint, {}, "Erreur lors de la récupération des données");

export const post = <T>(data: unknown,endpoint: string): Promise<ApiResponse<T>> =>
  request<T>(
    endpoint,
    jsonOptions("POST", data),
    "Erreur lors de l'envoi des données",
  );

export const postWithSchema = <T>(data: unknown,endpoint: string,schema: ZodType): Promise<ApiResponse<T>> => {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw result.error;
  }
  return post<T>(result.data, endpoint);
};

export const put = <T>(data: unknown,endpoint: string): Promise<ApiResponse<T>> =>
  request<T>(
    endpoint,
    jsonOptions("PUT", data),
    "Erreur lors de la modification des données",
  );

export const patch = <T>(data: unknown, endpoint: string): Promise<ApiResponse<T>> =>
  request<T>(
    endpoint,
    { ...jsonOptions("PUT", data), method: "PATCH" },
    "Erreur lors de la modification des données",
  );

export const trash = <T>(data: unknown,endpoint: string): Promise<ApiResponse<T>> =>
  request<T>(
    endpoint,
    jsonOptions("DELETE", data),
    "Erreur lors de la suppression des données",
  );
