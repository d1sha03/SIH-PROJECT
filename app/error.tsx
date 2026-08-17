"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="not-found"><div className="not-found-content"><div className="lost-orb grid place-items-center"><AlertTriangle size={30}/></div><div className="eyebrow">System exception</div><h1>One signal went dark.</h1><p>The network remains protected. Retry this view while GoldenHour keeps active emergency services connected.</p><button className="button-primary" onClick={reset}><RotateCcw size={14}/> Retry secure connection</button></div></main>;
}
