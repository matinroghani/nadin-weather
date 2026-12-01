import { Button, type ButtonProps } from "@mui/material";

export default function MainButton({
  children,
  variant = "contained",
  ...props
}: ButtonProps) {
  return (
    <Button variant={variant} {...props}>
      {children}
    </Button>
  );
}




