import NextAuth from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

function isUnconfiguredProd(): boolean {
  return process.env.NODE_ENV === "production" && !process.env.NEXTAUTH_SECRET;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ nextauth: string[] }> }
) {
  if (isUnconfiguredProd()) {
    const { nextauth } = await context.params;
    if (nextauth?.[0] === "session") {
      return NextResponse.json({}, { status: 200 });
    }
    if (nextauth?.[0] === "providers") {
      return NextResponse.json({}, { status: 200 });
    }
    return NextResponse.json(
      { error: "Authentication service requires NEXTAUTH_SECRET configuration." },
      { status: 503 }
    );
  }
  return handler(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ nextauth: string[] }> }
) {
  if (isUnconfiguredProd()) {
    return NextResponse.json(
      { error: "Authentication service requires NEXTAUTH_SECRET configuration." },
      { status: 503 }
    );
  }
  return handler(req, context);
}
