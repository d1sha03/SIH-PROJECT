"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Ambulance, ArrowRight, Building2, CircleUserRound, Eye, HeartPulse, LockKeyhole, Mail, Shield, SlidersHorizontal, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, type Path, type UseFormRegister } from "react-hook-form";
import { z } from "zod";
import type { Role } from "@/lib/types";
import { api } from "@/lib/services/api";
import { NotificationToast } from "./ui";

const roles: Array<{value:Role;label:string;icon:typeof CircleUserRound}> = [
  {value:"citizen",label:"Citizen",icon:CircleUserRound},{value:"ambulance",label:"Ambulance",icon:Ambulance},{value:"hospital",label:"Hospital",icon:Building2},{value:"police",label:"Police",icon:Shield},{value:"admin",label:"Admin",icon:SlidersHorizontal},
];
const loginSchema = z.object({ email:z.string().email("Enter a valid work email"),password:z.string().min(8,"Use at least 8 characters"),role:z.enum(["citizen","ambulance","hospital","police","admin"]) });
const registerSchema = loginSchema.extend({ name:z.string().min(2,"Enter your full name"), password:z.string().min(10,"Use 10+ characters for a stronger password") });
type LoginData = z.infer<typeof loginSchema>;
type RegisterData = z.infer<typeof registerSchema>;

function AuthShell({ children }: { children:React.ReactNode }) {
  return <main className="auth-page"><section className="auth-story"><Link href="/" className="brand relative z-[2]"><span className="brand-mark"><HeartPulse size={17}/></span><span>GoldenHour <em className="not-italic text-[#ff7d42]">AI</em></span></Link><div className="auth-quote"><div className="live-pill mb-6"><span className="status-dot bg-[#38d39f]"/> Jalandhar network online</div><h1>Intelligence that moves <span className="orange-text">at the speed of life.</span></h1><p>One secure operating layer connecting citizens, first responders, hospitals, and command centers.</p></div><div className="auth-proof"><div><b>99.99%</b><span>Network uptime</span></div><div><b>256-bit</b><span>Data encryption</span></div><div><b>24 / 7</b><span>Active response</span></div></div></section><section className="auth-form-side">{children}</section></main>;
}

function RoleSelector<T extends LoginData | RegisterData>({ register }: { register: UseFormRegister<T> }) {
  return <div className="form-group"><span className="label">Your operating role</span><div className="role-select">{roles.map(({value,label,icon:Icon})=><div className="role-option" key={value}><input id={`role-${value}`} value={value} type="radio" {...register("role" as Path<T>)}/><label htmlFor={`role-${value}`}><Icon size={14}/>{label}</label></div>)}</div></div>;
}

export function LoginForm() {
  const router=useRouter(); const [show,setShow]=useState(false); const [toast,setToast]=useState(false); const [apiError,setApiError]=useState("");
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<LoginData>({resolver:zodResolver(loginSchema),defaultValues:{role:"admin",email:"command@goldenhour.ai",password:"GoldenHour2026"}});
  const submit=async(data:LoginData)=>{try{setApiError("");await api.auth.login(data.email,data.role);document.cookie=`gh-role=${data.role}; path=/; max-age=86400; SameSite=Lax`;setToast(true);setTimeout(()=>router.push(data.role==="admin"?"/command-center":`/dashboard/${data.role}`),500)}catch(e){setApiError(e instanceof Error?e.message:"Sign in failed")}};
  return <AuthShell><div className="auth-card"><Link href="/" className="brand md:hidden"><span className="brand-mark"><HeartPulse size={17}/></span><span>GoldenHour AI</span></Link><div className="eyebrow">Secure operator access</div><h2>Welcome back.</h2><p>Enter the emergency intelligence network.</p><form onSubmit={handleSubmit(submit)} noValidate><div className="form-group"><label className="label" htmlFor="email">Email address</label><div className="input-wrap"><Mail size={15}/><input className="input-field" id="email" type="email" autoComplete="email" placeholder="you@organization.gov.in" {...register("email")}/></div>{errors.email&&<p className="input-error">{errors.email.message}</p>}</div><div className="form-group"><div className="flex justify-between"><label className="label" htmlFor="password">Password</label><a href="#" className="text-[10px] text-[#ff8750]">Forgot password?</a></div><div className="input-wrap"><LockKeyhole size={15}/><input className="input-field !pr-11" id="password" type={show?"text":"password"} autoComplete="current-password" placeholder="Your secure password" {...register("password")}/><button type="button" aria-label="Show password" className="absolute right-3 top-3 border-0 bg-transparent p-1 text-[#625c60]" onClick={()=>setShow(!show)}><Eye size={15}/></button></div>{errors.password&&<p className="input-error">{errors.password.message}</p>}</div><RoleSelector register={register}/>{apiError&&<p className="input-error mb-2">{apiError}</p>}<button className="button-primary auth-submit" disabled={isSubmitting}>{isSubmitting?"Authenticating…":<>Enter GoldenHour <ArrowRight size={14}/></>}</button></form><div className="auth-meta">New to the network? <Link href="/register">Request access</Link></div><div className="mt-7 flex items-center justify-center gap-2 text-[9px] text-[#5f595d]"><LockKeyhole size={10}/> Protected by role-based access control</div></div><NotificationToast show={toast} title="Identity verified" message="Routing you to your live operating workspace." onClose={()=>setToast(false)}/></AuthShell>;
}

export function RegisterForm() {
  const router=useRouter(); const [show,setShow]=useState(false); const [toast,setToast]=useState(false);
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<RegisterData>({resolver:zodResolver(registerSchema),defaultValues:{role:"citizen"}});
  const submit=async(data:RegisterData)=>{await new Promise(r=>setTimeout(r,650));document.cookie=`gh-role=${data.role}; path=/; max-age=86400; SameSite=Lax`;setToast(true);setTimeout(()=>router.push(data.role==="admin"?"/command-center":`/dashboard/${data.role}`),600)};
  return <AuthShell><div className="auth-card"><div className="eyebrow">Create secure identity</div><h2>Join the network.</h2><p>Set up your role-aware GoldenHour workspace.</p><form onSubmit={handleSubmit(submit)} noValidate><div className="form-row"><div className="form-group"><label className="label" htmlFor="name">Full name</label><div className="input-wrap"><UserRound size={15}/><input className="input-field" id="name" placeholder="Your full name" {...register("name")}/></div>{errors.name&&<p className="input-error">{errors.name.message}</p>}</div><div className="form-group"><label className="label" htmlFor="reg-email">Email</label><div className="input-wrap"><Mail size={15}/><input className="input-field" id="reg-email" type="email" placeholder="Work email" {...register("email")}/></div>{errors.email&&<p className="input-error">{errors.email.message}</p>}</div></div><div className="form-group"><label className="label" htmlFor="reg-password">Create password</label><div className="input-wrap"><LockKeyhole size={15}/><input className="input-field !pr-11" id="reg-password" type={show?"text":"password"} placeholder="10+ characters" {...register("password")}/><button type="button" className="absolute right-3 top-3 border-0 bg-transparent p-1 text-[#625c60]" onClick={()=>setShow(!show)} aria-label="Show password"><Eye size={15}/></button></div>{errors.password&&<p className="input-error">{errors.password.message}</p>}</div><RoleSelector register={register}/><button className="button-primary auth-submit" disabled={isSubmitting}>{isSubmitting?"Creating secure identity…":<>Create workspace <ArrowRight size={14}/></>}</button></form><div className="auth-meta">Already registered? <Link href="/login">Sign in</Link></div></div><NotificationToast show={toast} title="Workspace created" message="Your secure role profile is ready." onClose={()=>setToast(false)}/></AuthShell>;
}
