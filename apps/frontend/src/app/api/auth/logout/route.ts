import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  cookieStore.delete("next-auth.session-token");
  return NextResponse.redirect(
    new URL("/auth/sign-in", process.env.NEXT_PUBLIC_APP_URL),
  );
}
