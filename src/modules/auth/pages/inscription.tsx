import { useState } from "react";
import { Link } from "react-router-dom";
import { ZodError } from "zod";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { postWithSchema } from "../../api";
import {
  registrationSchema,
  type RegistrationFieldErrors,
  type RegistrationFormValues,
} from "../authSchema";
import AuthField from "../components/authField";
import AuthFormCard from "../components/authFormCard";
import type { AuthResponse } from "../auth.interfaces";

function Inscription() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [fieldErrors, setFieldErrors] = useState<RegistrationFieldErrors>({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const { error, handleError, clearError } = useApiError();

  function clearFieldError(field: keyof RegistrationFormValues) {
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    clearError();
  }

  async function inscription() {
    setLoading(true);
    setFieldErrors({});
    clearError();
    setSuccess("");

    try {
      await postWithSchema<AuthResponse>(
        { name, phone, email, password, passwordConfirmation },
        "auth/register",
        registrationSchema,
      );
      setSuccess(
        "Votre compte a été créé. Vous pouvez maintenant vous connecter.",
      );
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: RegistrationFieldErrors = error.flatten().fieldErrors;

        setFieldErrors({
          name: errors.name?.[0],
          phone: errors.phone?.[0],
          email: errors.email?.[0],
          password: errors.password?.[0],
          passwordConfirmation: errors.passwordConfirmation?.[0],
        });
      } else {
        handleError(error);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFormCard
      compact
      title="Créer un compte"
      description="Rejoignez-nous et développez vos compétences à votre rythme."
      footerPrompt="Vous avez déjà un compte ?"
      footerLink="Se connecter"
      footerTo="/login"
    >
      {success ? (
        <div
          className="login-form mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-4 text-center text-xs leading-5 text-emerald-100"
          role="status"
        >
          <p>{success}</p>
          <Link
            to="/login"
            className="mt-2 inline-flex font-bold text-[#f0b4c5] transition hover:text-white"
          >
            Aller à la connexion
          </Link>
        </div>
      ) : (
        <form
          noValidate
          className="login-form mt-4 space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            await inscription();
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <AuthField
              id="name"
              name="name"
              type="text"
              icon="user"
              label="Nom complet"
              autoComplete="name"
              placeholder="Votre nom"
              value={name}
              error={fieldErrors.name}
              onChange={(event) => {
                setName(event.target.value);
                clearFieldError("name");
              }}
            />
            <AuthField
              id="phone"
              name="phone"
              type="tel"
              icon="phone"
              label="Téléphone"
              autoComplete="tel"
              placeholder="+221770000000"
              value={phone}
              error={fieldErrors.phone}
              onChange={(event) => {
                setPhone(event.target.value);
                clearFieldError("phone");
              }}
            />
          </div>
          <AuthField
            id="signup-email"
            name="email"
            type="email"
            icon="email"
            label="Adresse e-mail"
            autoComplete="email"
            placeholder="nom@exemple.com"
            value={email}
            error={fieldErrors.email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearFieldError("email");
            }}
          />

          <AuthField
            id="signup-password"
            name="password"
            type="password"
            icon="lock"
            label="Mot de passe"
            autoComplete="new-password"
            placeholder="8 caractères minimum"
            value={password}
            error={fieldErrors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              clearFieldError("password");
            }}
          />
          <AuthField
            id="password-confirmation"
            name="passwordConfirmation"
            type="password"
            icon="lock"
            label="Confirmer le mot de passe"
            autoComplete="new-password"
            placeholder="Répétez votre mot de passe"
            value={passwordConfirmation}
            error={fieldErrors.passwordConfirmation}
            onChange={(event) => {
              setPasswordConfirmation(event.target.value);
              clearFieldError("passwordConfirmation");
            }}
          />

          <ErrorMessage message={error} />

          <button
            disabled={loading}
            type="submit"
            className="group flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-[#76243E] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(118,36,62,.3)] transition hover:-translate-y-0.5 hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Création du compte..." : "Créer mon compte"}
            {!loading && (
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
            )}
          </button>
        </form>
      )}
    </AuthFormCard>
  );
}

export default Inscription;
