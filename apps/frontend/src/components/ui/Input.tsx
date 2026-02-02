"use client";

import {
  TextField,
  InputAdornment,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

interface Option {
  label: string;
  value: string;
}

interface InputProps {
  label: string;
  name: string;
  value: string;
  type?: "text" | "email" | "number";
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  isPassword?: boolean;
  isSelect?: boolean;
  options?: Option[];
  isTextarea?: boolean;
  rows?: number;
  isRadio?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  name,
  value,
  type = "text",
  error,
  onChange,
  className = "",
  isPassword = false,
  isSelect = false,
  options = [],
  isTextarea = false,
  rows = 4,
  isRadio = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // RADIO
  if (isRadio) {
    return (
      <FormControl error={!!error}>
        <FormLabel>{label}</FormLabel>
        <RadioGroup name={name} value={value} onChange={onChange} row>
          {options.map((opt) => (
            <FormControlLabel
              key={opt.value}
              value={opt.value}
              control={<Radio />}
              label={opt.label}
            />
          ))}
        </RadioGroup>
      </FormControl>
    );
  }

  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <TextField
      fullWidth
      multiline={isTextarea}
      rows={isTextarea ? rows : undefined}
      select={isSelect}
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      type={!isSelect && !isTextarea ? inputType : undefined}
      error={!!error}
      helperText={error}
      className={className}
      InputProps={
        isPassword && !isSelect && !isTextarea
          ? {
              endAdornment: (
                <InputAdornment position="end">
                  {showPassword ? (
                    <Visibility
                      sx={{ cursor: "pointer" }}
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <VisibilityOff
                      sx={{ cursor: "pointer" }}
                      onClick={() => setShowPassword(true)}
                    />
                  )}
                </InputAdornment>
              ),
            }
          : undefined
      }
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px",
          backgroundColor: "#fff",
        },
        "& .MuiOutlinedInput-input": {
          padding: "10px 14px",
        },
        "& .MuiOutlinedInput-root.Mui-focused": {
          backgroundColor: "#fff",
        },
      }}
    >
      {isSelect &&
        options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
    </TextField>
  );
};

export default Input;
