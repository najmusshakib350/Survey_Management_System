import { ReactNode } from "react";
import DashboardWrapper from "@/src/components/common/DashboardWrapper";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { Session } from "next-auth";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayout({ children }: AdminLayoutProps) {
  const session: Session | null = await getServerSession(authOptions);
  let role: string = "ADMIN";

  if (session) {
    role = session.user.role;
  }

  return <DashboardWrapper role={role}>{children}</DashboardWrapper>;
}
