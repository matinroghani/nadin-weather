import { TextField, type TextFieldProps } from "@mui/material";

type InputProps = Omit<TextFieldProps, "variant"> & {
  variant?: TextFieldProps["variant"];
};

export default function Input({ variant = "outlined", ...props }: InputProps) {
  return (
    <TextField
      variant={variant}
      fullWidth
      {...props}
    />
  );
}
