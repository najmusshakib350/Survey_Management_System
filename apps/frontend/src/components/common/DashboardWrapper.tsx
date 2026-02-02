"use client";

import Sidebar from ".//Sidebar";
import Topbar from "./Topbar";
import { MENU_CONFIG } from "@/src/lib/menu.config";
import { useState } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: string;
}

export default function DashboardWrapper({
  children,
  role,
}: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        role={role}
        menuItemsAdmin={MENU_CONFIG.ADMIN}
        menuItemsOfficer={MENU_CONFIG.OFFICER}
      />
      <div className="flex-1 flex flex-col ml-[280px]">
        <Topbar handleDrawerToggle={handleDrawerToggle} />
        <main className="p-4 flex-1">{children}</main>
      </div>
    </div>
  );
}
