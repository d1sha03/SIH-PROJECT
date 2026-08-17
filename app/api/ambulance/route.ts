import { NextResponse } from "next/server";
import { incidents, units } from "@/lib/data";
export async function GET(){return NextResponse.json({success:true,data:{unit:units.find(u=>u.id==="ALS-12"),queue:incidents.filter(i=>i.status!=="resolved"),mission:{incidentId:"GH-2048",stage:"en-route",eta:"02:14"}}})}
