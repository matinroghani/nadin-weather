import { Box } from "@mui/material";

import moonWind from "../../../assets/images/loginPage/Moon cloud fast wind.png";
import moonRain from "../../../assets/images/loginPage/Moon cloud mid rain.png";
import sunRain from "../../../assets/images/loginPage/Sun cloud angled rain.png";
import MainImage from "../../../components/ui/Image";

export default function LoginImages() {
  return (
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        flex: { xs: "0 1 auto", md: "0 0 50%" },
        minWidth: 0,
        boxSizing: "border-box",

        bgcolor: "loginPanel.main",
        display: "flex",
        flexDirection: { xs: "row", md: "column" },
        alignItems: "center",
        justifyContent: "center",

        px: { xs: 0, sm: 4, md: 3 },
        py: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <MainImage
        src={moonRain}
        alt="Moon cloud mid rain"
        sx={{
          width: { xs: "25%", sm: "35%", md: "45%" },
          height: "auto",
          alignSelf: { md: "flex-end" },
          transform: {
            md: "translate(-50px, 50px)",
          },
          filter: {
            xs: "drop-shadow(-10px 12px 10px #12064355)",
            sm: "drop-shadow(-8px 20px 16px #12064366)",
            md: "drop-shadow(-12.8px 51.21px 21px #12064366)",
          },
        }}
      />

      <MainImage
        src={sunRain}
        alt="Sun cloud angled rain"
        sx={{
          width: { xs: "25%", sm: "35%", md: "45%" },
          height: "auto",
          alignSelf: { md: "flex-start" },
          transform: {
            md: "translate(50px, 0)",
          },
          filter: {
            xs: "drop-shadow(-10px 12px 10px #12064355)",
            sm: "drop-shadow(-8px 20px 16px #12064366)",
            md: "drop-shadow(-12.8px 51.21px 21px #12064366)",
          },
        }}
      />

      <MainImage
        src={moonWind}
        alt="Moon cloud fast wind"
        sx={{
          width: { xs: "25%", sm: "35%", md: "45%" },
          height: "auto",
          alignSelf: { md: "flex-end" },
          transform: {
            md: "translate(-10px, -50px)",
          },
          filter: {
            xs: "drop-shadow(-10px 12px 10px #12064355)",
            sm: "drop-shadow(-8px 20px 16px #12064366)",
            md: "drop-shadow(-12.8px 51.21px 21px #12064366)",
          },
        }}
      />
    </Box>
  );
}
