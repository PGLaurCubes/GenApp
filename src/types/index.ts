export type Screen =
  | "splash"
  | "animating"
  | "login"
  | "welcome-back"
  | "register-info"
  | "register-otp"
  | "forgot-password"
  | "forgot-otp"
  | "forgot-create-password"
  | "home"
  | "under-construction"
  | "terms"
  | "privacy";

export interface UserRecord {
  phone: string;
  password: string;
}
