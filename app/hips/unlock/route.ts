import { NextResponse } from "next/server"

// Open Hips is free now (2026-11-30): old one-tap unlock links just open the program.
export function GET(request: Request) {
  return NextResponse.redirect(new URL("/hips/program", request.url))
}
