import SignInForm from "@/components/auth/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kasin - Sign In",
  description: "Sign in to your account to access the Kasin dashboard and manage your projects, tasks, and team members efficiently.",
};

export default function SignIn() {
  return <SignInForm />;
}
