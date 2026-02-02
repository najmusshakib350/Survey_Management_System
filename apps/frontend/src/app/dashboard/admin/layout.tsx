import { ReactNode } from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/sign-in");
  }

  try {
    const decoded: DecodedToken = jwtDecode(session.user.token as string);
    const currentTime = Math.floor(Date.now() / 1000);
    if (decoded.exp < currentTime) {
      redirect("/api/auth/logout");
    }
  } catch (err) {
    redirect("/api/auth/logout");
  }

  if (session.user.role === "OFFICER") {
    redirect("/dashboard/officer");
  }

  return <>{children}</>;
}
