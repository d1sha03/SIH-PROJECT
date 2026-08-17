import { NextResponse } from "next/server";
import { incidents, units } from "@/lib/data";
export async function GET(){return NextResponse.json({success:true,data:{units:units.filter(u=>u.type==="police"),incidents,evidence:{incidentId:"GH-2048",frames:14,chainOfCustody:"verified"}}})}
