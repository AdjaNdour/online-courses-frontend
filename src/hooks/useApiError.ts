import { useCallback, useState } from "react";

export function useApiError() {
  const [error, setError] = useState("");

  const handleError = useCallback((error: unknown) => {
    setError(
      error instanceof Error ? error.message : "Une erreur inconnue est survenue.",
    );
  }, []);

  const clearError = useCallback(() => setError(""), []);

  return { error, handleError, clearError };
}
