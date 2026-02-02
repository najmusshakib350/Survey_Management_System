"use client";

import { Grid, IconButton, Button } from "@mui/material";
import Image from "next/image";
import { Menu as MenuIcon, Logout } from "@mui/icons-material";
import { useState } from "react";
import { signOut } from "next-auth/react";

interface TopbarProps {
  handleDrawerToggle: () => void;
}

export default function Topbar({ handleDrawerToggle }: TopbarProps) {
  const [openModal, setOpenModal] = useState(false);

  const handleLogout = () => signOut({ callbackUrl: "/auth/sign-in" });

  return (
    <Grid className="w-full h-16 bg-[#eff6ff] border-b flex items-center px-4 justify-between relative">
      {/* Hamburger */}
      <IconButton
        onClick={handleDrawerToggle}
        sx={{ display: { lg: "none" }, color: "#3AB451" }}
      >
        <MenuIcon />
      </IconButton>

      {/* Logo */}
      <div className="hidden lg:flex items-center gap-2"></div>

      {/* User */}
      <Grid className="cursor-pointer" onClick={() => setOpenModal(!openModal)}>
        <Image
          src="/assets/user-default-logo.png"
          width={50}
          height={50}
          alt="User"
          className="rounded-full border-[#3AB451] border-2"
        />
      </Grid>

      {openModal && (
        <Grid
          sx={{
            position: "absolute",
            top: "101%",
            right: 10,
            width: "150px",
            backgroundColor: "#eff6ff",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              py: 1,
              justifyContent: "start",
              width: "100%",
              backgroundColor: "#d9dde4",
              color: "#65758B",
              "&:hover": { backgroundColor: "#cfd4dd" },
            }}
          >
            Logout
          </Button>
        </Grid>
      )}
    </Grid>
  );
}
