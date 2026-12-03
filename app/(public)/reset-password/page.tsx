import { AuthForm } from "@/components/auth/auth-form";

export const metadata = { title: "Choose a new password" };

export default function ResetPasswordPage() {
  return <AuthForm mode="reset" />;
}
