import type { Metadata } from "next";
import { LoginForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Secure Sign In" };
export default function LoginPage(){ return <LoginForm/>; }
