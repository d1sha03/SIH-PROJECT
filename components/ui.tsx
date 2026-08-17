"use client";

import { motion, AnimatePresence, type HTMLMotionProps } from "framer-motion";
import { Check, ChevronRight, HeartPulse, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import type { Severity } from "@/lib/types";
import { cn, severityLabel } from "@/lib/utils";

export function Button({ children, variant = "primary", className, ...props }: HTMLMotionProps<"button"> & { variant?: "primary" | "secondary" }) {
  return <motion.button whileTap={{ scale: .98 }} className={cn(variant === "primary" ? "button-primary" : "button-secondary", className)} {...props}>{children}</motion.button>;
}

export function GlassPanel({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .38, ease: [.22,1,.36,1] }} className={cn("dashboard-panel", className)}>{children}</motion.section>;
}

export function PanelHead({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="panel-head"><div><div className="panel-title">{title}</div>{subtitle && <div className="panel-subtitle">{subtitle}</div>}</div>{action}</div>;
}

export function MetricCard({ label, value, foot, icon, className }: { label: string; value: string; foot: ReactNode; icon: ReactNode; className?: string }) {
  return <GlassPanel className={cn("metric-card", className)}><div className="metric-top"><span className="metric-label">{label}</span><span className="metric-icon">{icon}</span></div><div className="metric-value">{value}</div><div className="metric-foot">{foot}</div></GlassPanel>;
}

export function StatusBadge({ status, label }: { status: Severity | "ready" | "info" | "neutral"; label?: string }) {
  return <span className={cn("status-badge", status)}><i className="status-dot" />{label ?? (status === "info" || status === "neutral" ? status : severityLabel(status as Severity))}</span>;
}

export function Timeline({ steps, active = 2 }: { steps: Array<{ label: string; time: string }>; active?: number }) {
  return <div className="timeline">{steps.map((step, index) => <div key={step.label} className={cn("timeline-step", index < active && "done", index === active && "active")}><div className="timeline-dot">{index < active ? <Check size={12} /> : <span>{index + 1}</span>}</div><div className="timeline-copy"><b>{step.label}</b><span>{step.time}</span></div></div>)}</div>;
}

export function VoiceWave({ bars = 17 }: { bars?: number }) {
  return <div className="voice-wave" aria-label="Voice assistant listening">{Array.from({ length: bars }, (_, i) => <i key={i} />)}</div>;
}

export function SOSButton({ onClick }: { onClick: () => void }) {
  return <button className="sos-button" onClick={onClick} aria-label="Activate emergency SOS"><span><b>SOS</b><span>Hold for help</span></span></button>;
}

export function RoleAvatar({ initials, label }: { initials: string; label?: string }) {
  return <div className="avatar" title={label}>{initials}</div>;
}

export function LoadingSkeleton({ lines = 3 }: { lines?: number }) {
  return <div aria-label="Loading content"><div className="skeleton skeleton-title" />{Array.from({ length: lines }, (_, i) => <div className="skeleton skeleton-line" key={i} />)}</div>;
}

export function CountUp({ end, decimals = 0, suffix = "" }: { end: number; decimals?: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(end * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end]);
  return <>{value.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</>;
}

export function NotificationToast({ show, title, message, onClose }: { show: boolean; title: string; message: string; onClose: () => void }) {
  useEffect(() => { if (!show) return; const id = setTimeout(onClose, 4200); return () => clearTimeout(id); }, [show, onClose]);
  return <AnimatePresence>{show && <motion.div initial={{ opacity: 0, x: 30, y: 15 }} animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0, x: 30 }} className="toast"><div className="toast-icon"><Check size={16} /></div><div><b>{title}</b><p>{message}</p></div><button className="panel-action" onClick={onClose} aria-label="Close notification"><X size={13} /></button></motion.div>}</AnimatePresence>;
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="not-found-content"><div className="list-icon"><HeartPulse size={16} /></div><h3>{title}</h3><p>{detail}</p><button className="button-secondary">Explore incidents <ChevronRight size={13} /></button></div>;
}
