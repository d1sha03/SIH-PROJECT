import { NextResponse } from "next/server";
import { dailyIncidents, fleetEfficiency, responseTrend } from "@/lib/data";
export async function GET(){return NextResponse.json({success:true,data:{responseTrend,dailyIncidents,fleetEfficiency,summary:{medianResponse:3.58,verificationAccuracy:96.8,livesAssisted:906}}})}
