import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Create Account" };
export default function RegisterPage(){ return <RegisterForm/>; }
