import { AuthForm } from "@/components/auth/auth-form";
export const metadata = { title: "Password recovery" };
export default function ForgotPasswordPage() {
  return <AuthForm mode="forgot" />;
}
