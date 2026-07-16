import SignUpForm from "@/components/auth/SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kasin - Sign Up",
  description: "Create a new account to access the Kasin dashboard and manage your projects, tasks, and team members efficiently.",
  // other metadata
};

export default function SignUp() {
  return <SignUpForm />;
}
