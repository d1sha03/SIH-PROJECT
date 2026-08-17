import { HeartPulse } from "lucide-react";

export default function Loading() {
  return <main className="min-h-screen bg-[#161316] p-8"><div className="mx-auto max-w-[1440px]"><div className="flex h-14 items-center gap-3"><span className="brand-mark"><HeartPulse size={17}/></span><div><div className="skeleton h-3 w-28"/><div className="skeleton mt-2 h-2 w-20"/></div></div><div className="mt-12 grid grid-cols-12 gap-4"><div className="skeleton col-span-8 h-[520px] rounded-[24px]"/><div className="skeleton col-span-4 h-[520px] rounded-[24px]"/><div className="skeleton col-span-12 h-32 rounded-[24px]"/></div></div></main>;
}
