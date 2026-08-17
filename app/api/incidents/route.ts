import { NextRequest, NextResponse } from "next/server";
import { incidents } from "@/lib/data";
import type { ApiResponse, Incident } from "@/lib/types";

export async function GET(req:NextRequest){const id=req.nextUrl.searchParams.get("id");if(id){const incident=incidents.find(i=>i.id===id);if(!incident)return NextResponse.json<ApiResponse<never>>({success:false,data:null as never,message:"Incident not found"},{status:404});return NextResponse.json<ApiResponse<Incident>>({success:true,data:incident});}return NextResponse.json<ApiResponse<Incident[]>>({success:true,data:incidents});}
