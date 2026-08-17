import Link from "next/link";
import { ArrowLeft, HeartPulse } from "lucide-react";

export default function NotFound() {
  return <main className="not-found"><div className="not-found-content"><div className="lost-orb"/><div className="eyebrow">Signal lost · 404</div><h1>This route went quiet.</h1><p>The emergency network is online, but the page you requested moved beyond our coverage area.</p><Link href="/command-center" className="button-primary"><ArrowLeft size={14}/> Return to Command Center</Link><div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-[#5f595d]"><HeartPulse size={12}/> GoldenHour AI systems remain operational</div></div></main>;
}
