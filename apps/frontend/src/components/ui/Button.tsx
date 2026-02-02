"use client";

import { Button as MuiButton, CircularProgress } from "@mui/material";

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  loading?: boolean;
  fullWidth?: boolean;
  type?: "button" | "submit";
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  className = "",
  loading = false,
  fullWidth = true,
  type = "button",
}) => {
  return (
    <MuiButton
      fullWidth={fullWidth}
      variant="contained"
      onClick={onClick}
      disabled={loading}
      type={type}
      className={className}
      sx={{
        backgroundColor: "#27963C",
        "&:hover": { backgroundColor: "#33B14A" },
        borderRadius: "12px",
        py: 1.5,
        fontWeight: 500,
      }}
    >
      {loading ? <CircularProgress size={24} /> : children}
    </MuiButton>
  );
};

export default Button;
