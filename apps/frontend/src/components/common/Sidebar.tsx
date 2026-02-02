"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Collapse,
  List,
  ListItemButton,
  ListItemText,
  Grid,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { MenuItem } from "@/src/lib/menu.config";

interface SidebarProps {
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
  role: string;
  menuItemsAdmin: MenuItem[];
  menuItemsOfficer: MenuItem[];
}

export default function Sidebar({
  mobileOpen,
  handleDrawerToggle,
  role,
  menuItemsAdmin,
  menuItemsOfficer,
}: SidebarProps) {
  const router = useRouter();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const menuItems = role === "ADMIN" ? menuItemsAdmin : menuItemsOfficer;

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleNavigation = (label: string, path?: string) => {
    setActiveItem(label);
    if (path) router.push(path);
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={handleDrawerToggle}
        />
      )}

      <div
        className={`fixed top-0 left-0 z-50 h-screen w-[280px] bg-[#eff6ff] p-2 shadow-md overflow-y-auto
        transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <Grid sx={{ display: "flex", justifyContent: "start", mb: "30px" }}>
          <span className="font-bold text-xl text-[#65758B]">
            Survey System
          </span>
        </Grid>

        <List component="nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <ListItemButton
                      onClick={() => toggleMenu(item.label)}
                      sx={{
                        display: "flex",
                        gap: "15px",
                        borderRadius: "8px",
                        backgroundColor:
                          activeItem === item.label ? "#d9dde4" : "transparent",
                        "&:hover": { backgroundColor: "#d9dde4" },
                      }}
                    >
                      {Icon && <Icon sx={{ color: "#65758B" }} />}
                      <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{
                          sx: { fontSize: 18, fontWeight: 500 },
                        }}
                      />
                      {openMenus[item.label] ? (
                        <ExpandLess sx={{ color: "#65758B" }} />
                      ) : (
                        <ExpandMore sx={{ color: "#65758B" }} />
                      )}
                    </ListItemButton>

                    <Collapse
                      in={openMenus[item.label]}
                      timeout="auto"
                      unmountOnExit
                    >
                      <List
                        component="div"
                        disablePadding
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        {item.children.map((child) => {
                          const ChildIcon = child.icon;
                          return (
                            <ListItemButton
                              key={child.label}
                              onClick={() =>
                                handleNavigation(child.label, child.path)
                              }
                              sx={{
                                width: "90%",
                                mx: "auto",
                                pl: 4,
                                display: "flex",
                                gap: "15px",
                                borderRadius: "8px",
                                backgroundColor:
                                  activeItem === child.label
                                    ? "#d9dde4"
                                    : "transparent",
                                "&:hover": { backgroundColor: "#d9dde4" },
                              }}
                            >
                              {ChildIcon && (
                                <ChildIcon sx={{ color: "#65758B" }} />
                              )}
                              <ListItemText
                                primary={child.label}
                                primaryTypographyProps={{
                                  sx: { fontSize: 16, fontWeight: 500 },
                                }}
                              />
                            </ListItemButton>
                          );
                        })}
                      </List>
                    </Collapse>
                  </>
                ) : (
                  <ListItemButton
                    onClick={() => handleNavigation(item.label, item.path)}
                    sx={{
                      display: "flex",
                      gap: "15px",
                      borderRadius: "8px",
                      backgroundColor:
                        activeItem === item.label ? "#d9dde4" : "transparent",
                      "&:hover": { backgroundColor: "#d9dde4" },
                    }}
                  >
                    {Icon && <Icon sx={{ color: "#65758B" }} />}
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        sx: { fontSize: 18, fontWeight: 500 },
                      }}
                    />
                  </ListItemButton>
                )}
              </div>
            );
          })}
        </List>
      </div>
    </>
  );
}
