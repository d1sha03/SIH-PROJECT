import { NextResponse } from "next/server";
import { hospitals, incidents, medicalProfile } from "@/lib/data";
export async function GET(){return NextResponse.json({success:true,data:{profile:medicalProfile,nearbyHospitals:hospitals.slice(0,3),nearbyIncidents:incidents.slice(0,3),coverage:"protected"}})}
