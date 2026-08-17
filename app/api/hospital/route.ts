import { NextResponse } from "next/server";
import { hospitals } from "@/lib/data";
import type { ApiResponse, Hospital } from "@/lib/types";
export async function GET(){return NextResponse.json<ApiResponse<Hospital[]>>({success:true,data:hospitals})}
