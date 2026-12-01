
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

type MainImageProps = {
  src: string;
  alt: string;
  sx?: SxProps<Theme>;
};

export default function MainImage({
  src,
  alt,
  sx,
}: MainImageProps) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={sx}
    />
  );
}
