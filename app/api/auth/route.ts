import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse, Role } from "@/lib/types";

const allowed: Role[]=["citizen","ambulance","hospital","police","admin"];
export async function POST(req:NextRequest){
 const body=await req.json() as {email?:string;role?:Role};
 if(!body.email||!body.role||!allowed.includes(body.role)) return NextResponse.json<ApiResponse<never>>({success:false,data:null as never,message:"Valid email and role are required"},{status:400});
 return NextResponse.json<ApiResponse<{token:string;role:Role}>>({success:true,data:{token:`gh_demo_${body.role}_2026`,role:body.role},message:"Identity verified"});
}
