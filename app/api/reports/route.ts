import { NextResponse } from "next/server";
import { reports } from "@/lib/data";
import type { ApiResponse, Report } from "@/lib/types";
export async function GET(){return NextResponse.json<ApiResponse<Report[]>>({success:true,data:reports})}
