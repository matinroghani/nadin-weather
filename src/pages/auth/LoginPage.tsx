
import { Box } from "@mui/material";

import LoginForm from "../../features/auth/components/LoginForm";
import LoginImages from "../../features/auth/components/LoginImages";
import LangSelect from "../../components/shared/LanguageSelector";

export default function LoginPage() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        p: { xs: 2, sm: 4, md: 5 },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 960,
        }}
      >
        <Box
          component="section"
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: { xs: "column-reverse", md: "row" },
            alignItems: "stretch",
            overflow: "hidden",
            borderRadius: 3,
            bgcolor: "background.paper",
            boxShadow: 3,
          }}
        >
          <LoginForm />
          <LoginImages />
        </Box>

        <Box
          component="footer"
          sx={{
            display: "flex",
            justifyContent: "center",
            mt:5,
            mx:"auto",
            width:"20%"
          }}
        >
          <LangSelect />
        </Box>
      </Box>
    </Box>
  );
}
