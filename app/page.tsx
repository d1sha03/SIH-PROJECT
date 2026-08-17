"use client";

import { motion } from "framer-motion";
import {
  Activity, Ambulance, ArrowRight, AudioLines, BrainCircuit, Building2, Camera,
  CheckCircle2, ChevronDown, CircleUserRound, Github, HeartPulse, MapPin,
  Mic2, Play, Radio, ScanLine, Shield, Siren, Sparkles, Users, Waypoints
} from "lucide-react";
import Link from "next/link";
import { CityMap, DetectionVideo } from "@/components/visuals";
import { CountUp, VoiceWave } from "@/components/ui";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .55, ease: [.22, 1, .36, 1] as [number,number,number,number] } };

function Logo() {
  return <Link href="/" className="brand"><span className="brand-mark"><HeartPulse size={17}/></span><span>GoldenHour <em className="not-italic text-[#ff7d42]">AI</em></span></Link>;
}

function Header() {
  return <nav className="site-nav"><div className="nav-inner"><Logo/><div className="nav-links"><a href="#platform">Platform</a><a href="#verification">AI Verification</a><a href="#ecosystem">Ecosystem</a><Link href="/analytics">Intelligence</Link></div><div className="nav-actions"><Link href="/login" className="button-secondary !px-4 !py-2.5">Sign in</Link><Link href="/command-center" className="button-primary !px-4 !py-2.5">Open platform <ArrowRight size={13}/></Link></div></div></nav>;
}

const flow = [
  { n:"01", title:"Detect", text:"Edge vision identifies impact patterns in milliseconds.", icon:ScanLine },
  { n:"02", title:"Verify", text:"Multimodal AI rules out false alarms with 96.8% accuracy.", icon:CheckCircle2 },
  { n:"03", title:"Analyze", text:"Severity, victims and road conditions are assessed live.", icon:BrainCircuit },
  { n:"04", title:"Dispatch", text:"The right units and hospital are coordinated instantly.", icon:Waypoints },
  { n:"05", title:"Save", text:"A shared live picture protects the golden hour.", icon:HeartPulse },
];

const roles = [
  { title:"Citizen", text:"Instant SOS, medical profile and live safety guidance.", icon:CircleUserRound, href:"/dashboard/citizen" },
  { title:"Ambulance", text:"Priority queue, navigation and patient context.", icon:Ambulance, href:"/dashboard/ambulance" },
  { title:"Hospital", text:"Arrival intelligence and real-time capacity readiness.", icon:Building2, href:"/dashboard/hospital" },
  { title:"Police", text:"Traffic control, evidence and scene coordination.", icon:Shield, href:"/dashboard/police" },
  { title:"Administrator", text:"Every signal, unit and outcome in one command layer.", icon:Users, href:"/command-center" },
];

export default function LandingPage() {
  return <>
    <Header/>
    <main>
      <section className="hero"><div className="container-main hero-grid"><motion.div className="hero-copy" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.75,ease:[.22,1,.36,1]}}><div className="live-pill"><span className="status-dot bg-[#38d39f]"/> Emergency intelligence · Live</div><h1>Every Second Can <span className="orange-text">Save a Life.</span></h1><p className="hero-lede">GoldenHour AI uses Edge AI, Computer Vision, and intelligent emergency coordination to reduce response time when road accidents happen.</p><div className="hero-ctas"><Link href="/command-center" className="button-primary">Launch Command Center <ArrowRight size={15}/></Link><a href="#verification" className="button-secondary"><Play size={14} fill="currentColor"/> Watch live demo</a></div><div className="trust-row"><div className="trust-avatars"><span className="trust-avatar orange">AI</span><span className="trust-avatar">112</span><span className="trust-avatar">H+</span><span className="trust-avatar">PCR</span></div><span>Trusted architecture for smart city responders</span></div></motion.div><motion.div initial={{opacity:0,scale:.94,x:30}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.9,delay:.12,ease:[.22,1,.36,1]}}><CityMap/></motion.div></div><div className="hero-scroll"><span>Explore</span><ChevronDown size={12}/><i className="scroll-line"/></div></section>

      <section className="landing-section pt-12"><div className="container-main"><motion.div className="stats-grid" {...reveal}><div className="stat-item"><div className="stat-number"><CountUp end={18430}/><span>+</span></div><div className="stat-label">Incidents detected</div></div><div className="stat-item"><div className="stat-number"><CountUp end={4.2} decimals={1}/> <span>min</span></div><div className="stat-label">Average response</div></div><div className="stat-item"><div className="stat-number"><CountUp end={96.8} decimals={1}/><span>%</span></div><div className="stat-label">Detection accuracy</div></div><div className="stat-item"><div className="stat-number"><CountUp end={142}/></div><div className="stat-label">Connected hospitals</div></div></motion.div></div></section>

      <section className="landing-section" id="platform"><div className="container-main"><motion.div className="section-head center" {...reveal}><div className="section-kicker">One connected response</div><h2 className="section-title">From impact to intervention,<br/>without losing a second.</h2><p className="section-copy">Five intelligent layers turn fragmented emergency signals into coordinated action.</p></motion.div><div className="flow-grid">{flow.map(({n,title,text,icon:Icon},i)=><motion.div className="flow-card" key={title} {...reveal} transition={{duration:.5,delay:i*.06,ease:[.22,1,.36,1]}}><span className="flow-index">{n}</span><div className="flow-icon"><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></motion.div>)}</div></div></section>

      <section className="landing-section" id="verification"><div className="container-main"><motion.div className="section-head" {...reveal}><div className="section-kicker">Multimodal AI verification</div><h2 className="section-title">Sees the accident.<br/>Understands the emergency.</h2><p className="section-copy">Computer vision, acoustic verification and contextual intelligence agree before a unit moves.</p></motion.div><motion.div className="verify-grid" {...reveal}><DetectionVideo/><div className="verify-panel panel"><div className="verify-head"><div className="eyebrow flex items-center gap-2"><Sparkles size={12} color="#ff7e42"/> GoldenHour Vision v4</div><h3>Collision confirmed in 1.8 seconds.</h3><p>High-impact lateral collision with vulnerable road user detected. Nearest ALS unit pre-selected.</p></div><div><div className="verify-metrics"><div className="verify-metric"><span>Severity</span><strong className="critical">Critical</strong></div><div className="verify-metric"><span>Victims</span><strong>3 detected</strong></div><div className="verify-metric"><span>Audio verified</span><strong className="text-[#38d39f]">Yes</strong></div><div className="verify-metric"><span>False positive</span><strong>0.07%</strong></div></div><div className="confidence-large"><div className="confidence-row"><span>Model confidence</span><b>96<span className="text-[22px] text-[#ff7e42]">%</span></b></div><div className="confidence-track"><motion.div className="confidence-fill" initial={{width:0}} whileInView={{width:"96%"}} viewport={{once:true}} transition={{duration:1.1,ease:[.22,1,.36,1]}}/></div></div></div></div></motion.div></div></section>

      <section className="landing-section"><div className="container-main"><motion.div className="section-head center" {...reveal}><div className="section-kicker">Emergency voice</div><h2 className="section-title">A calm voice when the<br/>world feels anything but.</h2><p className="section-copy">The assistant listens, reassures, and turns conversation into structured response data.</p></motion.div><motion.div className="voice-grid" {...reveal}><div className="voice-stage panel"><div className="flex items-center justify-between"><div className="eyebrow">Voice assistant · Connected</div><Radio size={15} color="#38d39f"/></div><div className="voice-orb"><VoiceWave bars={11}/></div><div className="voice-status"><Mic2 size={13} className="mx-auto mb-2"/>Listening for emergency details…</div></div><div className="conversation panel"><div className="bubble ai"><div className="bubble-label">GoldenHour AI · 10:42</div>We detected an accident near your location. Are you or anyone nearby injured?</div><div className="bubble user"><div className="bubble-label">Citizen · 10:42</div>My friend is unconscious. He is breathing, but there is blood near his head.</div><div className="bubble ai"><div className="bubble-label">GoldenHour AI · Now</div>Help is 2 minutes away. Do not move him. Keep his airway clear and stay with me.</div><div className="summary-card"><div className="flex items-center gap-2 text-[11px] font-medium"><Sparkles size={13} color="#ff8047"/> AI Generated Summary</div><div className="summary-list"><div><span>Patient state</span><b>Unconscious · Breathing</b></div><div><span>Injury</span><b>Suspected head trauma</b></div><div><span>Response</span><b>ALS-12 dispatched</b></div><div><span>Instruction</span><b>Spinal precautions</b></div></div></div></div></motion.div></div></section>

      <section className="landing-section" id="ecosystem"><div className="container-main"><motion.div className="section-head center" {...reveal}><div className="section-kicker">One shared operating picture</div><h2 className="section-title">Built for everyone who<br/>changes the outcome.</h2></motion.div><div className="role-grid">{roles.map(({title,text,icon:Icon,href},i)=><motion.div key={title} {...reveal} transition={{duration:.45,delay:i*.05,ease:[.22,1,.36,1]}}><Link className="role-card block" href={href}><div className="role-icon"><Icon size={20}/></div><h3>{title}</h3><p>{text}</p><ArrowRight className="role-arrow" size={16}/></Link></motion.div>)}</div></div></section>
    </main>
    <footer className="site-footer"><div className="container-main"><div className="footer-inner"><Logo/><div className="footer-links"><Link href="/command-center">Platform</Link><Link href="/analytics">Analytics</Link><a href="#"><Github size={13}/></a><a href="#">Privacy</a><a href="mailto:hello@goldenhour.ai">Contact</a></div></div><div className="copyright"><span>Saving lives during the golden hour.</span><span>© 2026 GoldenHour AI · Jalandhar, Punjab</span></div></div></footer>
  </>;
}
