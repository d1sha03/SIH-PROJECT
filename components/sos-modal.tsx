"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { VoiceWave } from "./ui";

export function SOSModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [count, setCount] = useState(15);
  useEffect(() => { if (!open) { setCount(15); return; } const id = setInterval(() => setCount((n) => Math.max(0, n - 1)), 1000); return () => clearInterval(id); }, [open]);
  return <AnimatePresence>{open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.div className="sos-modal" initial={{ opacity: 0, scale: .9, y: 25 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .94 }} transition={{ ease: [.22,1,.36,1] }} onClick={(e) => e.stopPropagation()}><div className="eyebrow">Emergency protocol armed</div><div className="countdown"><b>{count}</b><span>seconds</span></div><h2>Are you safe?</h2><p>Voice assistant is listening. Your location and medical profile are ready to dispatch.</p><VoiceWave bars={13}/><div className="modal-actions"><button className="safe-button" onClick={onClose}>I’m Safe</button><button className="help-button" onClick={onClose}>Need Help Now</button><button className="cancel" onClick={onClose}>Cancel alert</button></div></motion.div></motion.div>}</AnimatePresence>;
}
