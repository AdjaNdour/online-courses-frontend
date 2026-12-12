export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "teacher" | "learner";
  is_active: boolean;
  email_verified: boolean;
  email_verified_at: Date | null;
  last_login_at: Date | null;
  created_at: Date;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  session_id: string;
  user: User;
  updated_at: Date;
}



export interface loginPayload {
  email: string;
  password: string;
}

export interface UserConnect {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "teacher" | "learner";
}