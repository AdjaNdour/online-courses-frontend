import { z } from "zod";

export const registrationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Le nom doit contenir au moins 2 caractères.")
      .max(100, "Le nom ne peut pas dépasser 100 caractères."),
    phone: z
      .string()
      .trim()
      .regex(
        /^\+\d{12}$/,
        "Le numéro doit contenir + suivi de 12 chiffres.",
      ),
    email: z
      .string()
      .trim()
      .email("Saisissez une adresse e-mail valide.")
      .max(190, "L’adresse e-mail ne peut pas dépasser 190 caractères."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
      .max(128, "Le mot de passe est trop long.")
      .regex(/[A-Z]/, "Ajoutez une majuscule.")
      .regex(/[a-z]/, "Ajoutez une minuscule.")
      .regex(/[0-9]/, "Ajoutez un chiffre.")
      .refine(
        (value) => new TextEncoder().encode(value).length <= 72,
        "Le mot de passe ne doit pas dépasser 72 octets.",
      ),
    passwordConfirmation: z
      .string()
      .min(1, "Veuillez confirmer votre mot de passe."),
  })
  .refine((values) => values.password === values.passwordConfirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["passwordConfirmation"],
  })
  .transform(
    (values) => ({
      name: values.name,
      phone: values.phone,
      email: values.email,
      password: values.password,
      password_confirmation: values.passwordConfirmation,
    }),
  );
export type registerFormOutput = z.infer<typeof registrationSchema>;
export type RegistrationFormValues = z.input<typeof registrationSchema>;
export type RegistrationFieldErrors = Partial<Record<keyof RegistrationFormValues, string>>;

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Saisissez une adresse e-mail valide.")
      .max(254, "L’adresse e-mail est trop longue."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères."),
  })
  .transform((val) => ({
    email: val.email,
    password: val.password
  }));

export type loginFormOutput = z.infer<typeof loginSchema>;
export type loginFormValues = z.input<typeof registrationSchema>;
export type loginFormFieldErrors = Partial<Record<keyof loginFormValues , string>>