import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/lib/query-provider";

export const metadata: Metadata = {
  title: { default: "GoldenHour AI — Emergency Intelligence", template: "%s · GoldenHour AI" },
  description: "AI-powered Emergency Detection, Verification & Response Coordination Platform for Smart Cities.",
  keywords: ["emergency response", "smart city", "AI accident detection", "ambulance coordination"],
  icons: { icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22><rect width=%2232%22 height=%2232%22 rx=%229%22 fill=%22%23ff6d29%22/><path d=%22M7 17h5l2-6 4 12 2-6h5%22 fill=%22none%22 stroke=%22%23161316%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><QueryProvider>{children}</QueryProvider></body></html>;
}
