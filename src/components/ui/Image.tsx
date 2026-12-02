
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

type MainImageProps = {
  src: string;
  alt: string;
  sx?: SxProps<Theme>;
  isAnimated?: boolean;
};

export default function MainImage({
  src,
  alt,
  sx,
  isAnimated = true,
}: MainImageProps) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{
        ...(isAnimated && {
          animation: "weatherFloat 4s ease-in-out infinite",
          transformOrigin: "center",
          "@keyframes weatherFloat": {
            "0%, 100%": {
              transform: "translateY(0) rotate(-1deg)",
            },
            "50%": {
              transform: "translateY(-9px) rotate(1deg)",
            },
          },
        }),
        "@media (prefers-reduced-motion: reduce)": {
          animation: "none",
        },
        ...sx,
      }}
    />
  );
}
