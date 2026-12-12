import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { post, postWithSchema } from "../../api";
import AuthField from "../components/authField";
import AuthFormCard from "../components/authFormCard";
import { AuthResponse } from "../auth.interfaces";
import { loginFormFieldErrors, loginSchema } from "../authSchema";
import { ZodError } from "zod";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { error, handleError, clearError } = useApiError();
  const nav = useNavigate();

  async function connexion() {
    setLoading(true);
    clearError();

    try {
      const result = await postWithSchema<AuthResponse>(
        { email, password },
        "auth/login",
        loginSchema,
      );
      localStorage.setItem("access_token", result.data.access_token);
      localStorage.setItem("refresh_token", result.data.refresh_token);
      localStorage.setItem("user", JSON.stringify(result.data.user));
      await nav("/dashboard");
    } catch (error) {
      if (error instanceof ZodError) {
        const nextError: loginFormFieldErrors = error.flatten().fieldErrors ;

      }
      handleError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFormCard
      title="Connexion"
      description="Retrouvez votre espace et poursuivez votre apprentissage."
      footerPrompt="Vous n’avez pas encore de compte ?"
      footerLink="Créer un compte"
      footerTo="/inscription"
    >
      <form
        className="login-form mt-5 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          await connexion();
        }}
      >
        <AuthField
          id="email"
          name="email"
          type="email"
          icon="email"
          label="Adresse e-mail"
          autoComplete="email"
          placeholder="nom@exemple.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearError();
          }}
        />
        <AuthField
          id="password"
          name="password"
          type="password"
          icon="lock"
          label="Mot de passe"
          autoComplete="current-password"
          placeholder="Votre mot de passe"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearError();
          }}
        />

        <ErrorMessage message={error} />

        <button
          disabled={loading}
          type="submit"
          className="group flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-[#76243E] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(118,36,62,.3)] transition hover:-translate-y-0.5 hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Connexion en cours...
            </>
          ) : (
            <>
              Se connecter
              <svg
                className="size-4 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </button>
      </form>

      <p className="auth-catalog-link mt-3 text-center text-[10px] leading-4 text-white/50">
        Vous souhaitez découvrir les formations avant de vous connecter ?{" "}
        <Link
          to="/catalogue"
          className="font-bold text-[#D98DA3] transition hover:text-white"
        >
          Parcourir le catalogue
        </Link>
      </p>
    </AuthFormCard>
  );
}

export default Login;
