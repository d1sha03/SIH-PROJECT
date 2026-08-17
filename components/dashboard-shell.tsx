"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, Ambulance, BarChart3, Bell, Building2, ChevronRight, CircleUserRound,
  Command, FileText, HeartPulse, LayoutDashboard, Map, Search, Settings, Shield,
  Siren, SlidersHorizontal, Sparkles, Users, X
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RoleAvatar } from "./ui";

const nav = [
  { label: "Command Center", href: "/command-center", icon: LayoutDashboard },
  { label: "Live Incidents", href: "/incidents/GH-2048", icon: Siren, count: "5" },
  { label: "Hospitals", href: "/dashboard/hospital", icon: Building2 },
  { label: "Ambulances", href: "/dashboard/ambulance", icon: Ambulance },
  { label: "Police", href: "/dashboard/police", icon: Shield },
  { label: "Citizen Portal", href: "/dashboard/citizen", icon: Users },
];
const insightNav = [
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
];

const roleNames: Record<Role, { name: string; initials: string }> = {
  admin: { name: "Harleen Kaur", initials: "HK" }, citizen: { name: "Aarav Sharma", initials: "AS" },
  ambulance: { name: "Dr. Mehar Singh", initials: "MS" }, hospital: { name: "Civil Hospital", initials: "CH" },
  police: { name: "SI Prabhjot Kaur", initials: "PK" },
};

function Logo() {
  return <Link href="/" className="brand"><span className="brand-mark"><HeartPulse size={17}/></span><span>GoldenHour <em className="not-italic text-[#ff7d42]">AI</em></span></Link>;
}

export function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const profile = roleNames[role];
  return <aside className="sidebar"><Logo/><div className="sidebar-section">Operations</div><nav className="sidebar-nav">{nav.map(({ label, href, icon: Icon, count }) => <Link key={href} href={href} className={cn("sidebar-link", pathname === href && "active")}><Icon size={15}/><span>{label}</span>{count && <i className="sidebar-count">{count}</i>}</Link>)}</nav><div className="sidebar-section">Intelligence</div><nav className="sidebar-nav">{insightNav.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className={cn("sidebar-link", pathname === href && "active")}><Icon size={15}/><span>{label}</span></Link>)}</nav><div className="sidebar-footer"><div className="system-card"><div className="system-head"><span className="status-dot bg-[#38d39f]"/> All systems nominal</div><p>Edge network · 99.99% uptime</p></div><Link href="/settings" className="user-card"><RoleAvatar initials={profile.initials}/><div className="user-info"><b>{profile.name}</b><span>{role} access</span></div><ChevronRight size={13} color="#5e585c"/></Link></div></aside>;
}

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const items = useMemo(() => [...nav, ...insightNav].filter((item) => item.label.toLowerCase().includes(query.toLowerCase())), [query]);
  const go = (href: string) => { onClose(); router.push(href); };
  return <AnimatePresence>{open && <motion.div className="command-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}><motion.div className="command-dialog" initial={{opacity:0,y:-16,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-10}} onClick={(e)=>e.stopPropagation()}><div className="command-input"><Search size={17} color="#777176"/><input autoFocus placeholder="Search incidents, units, hospitals…" value={query} onChange={(e)=>setQuery(e.target.value)}/><kbd>ESC</kbd></div><div className="command-results">{items.map(({label,href,icon:Icon})=><button className="command-item w-full border-0 bg-transparent text-left" key={href} onClick={()=>go(href)}><Icon size={14}/><span>{label}</span><span>Open ↵</span></button>)}{items.length === 0 && <div className="p-8 text-center text-[10px] text-[#6b6569]">No command found for “{query}”</div>}</div></motion.div></motion.div>}</AnimatePresence>;
}

export function Topbar({ title, subtitle, onOpenCommand }: { title: string; subtitle: string; onOpenCommand: () => void }) {
  return <header className="topbar"><div><div className="topbar-title">{title}</div><div className="topbar-sub">{subtitle}</div></div><div className="topbar-actions"><button className="command-trigger" onClick={onOpenCommand}><Search size={13}/><span>Quick search</span><kbd>⌘ K</kbd></button><button className="icon-button" aria-label="AI assistant"><Sparkles size={15}/></button><button className="icon-button relative" aria-label="Notifications"><Bell size={15}/><i className="absolute right-[7px] top-[7px] h-[5px] w-[5px] rounded-full bg-[#ff6d29]"/></button></div></header>;
}

export function DashboardShell({ children, role = "admin", title, subtitle = "Jalandhar Smart City Network" }: { children: ReactNode; role?: Role; title: string; subtitle?: string }) {
  const [palette, setPalette] = useState(false);
  const close = useCallback(() => setPalette(false), []);
  useEffect(() => { const handler = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((v) => !v); } if (e.key === "Escape") setPalette(false); }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); }, []);
  return <div className="app-shell"><Sidebar role={role}/><Topbar title={title} subtitle={subtitle} onOpenCommand={()=>setPalette(true)}/><main className="app-main">{children}</main><CommandPalette open={palette} onClose={close}/></div>;
}

export function PageHeading({ title, description, actions }: { title: string; description: string; actions?: ReactNode }) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{actions && <div className="page-actions">{actions}</div>}</div>;
}

export function IconForRole({ role }: { role: Role }) {
  const icons = { admin: SlidersHorizontal, citizen: CircleUserRound, ambulance: Ambulance, hospital: Building2, police: Shield };
  const Icon = icons[role]; return <Icon size={15}/>;
}
