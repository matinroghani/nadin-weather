import { Box, Typography } from "@mui/material";

import Input from "../../../components/ui/Input";
import MainButton from "../../../components/ui/Button";
import useAuth from "../hooks/useAuth";
import { useState, type ComponentProps } from "react";
import { useTranslation } from "react-i18next";

export default function LoginForm() {
  const { t } = useTranslation();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [hasNameError, setHasNameError] = useState(false);

  type FormSubmitHandler = NonNullable<ComponentProps<"form">["onSubmit"]>;

  const handleSubmit: FormSubmitHandler = (event) => {
    event.preventDefault();

    const trimName = name.trim();

    if (!trimName) {
      setHasNameError(true);
      return;
    }

    setHasNameError(false);

    login(trimName);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);

    if (hasNameError) {
      setHasNameError(false);
    }
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{
          width: { xs: "100%", md: "50%" },
          flex: { xs: "0 1 auto", md: "0 0 50%" },
          minWidth: 0,
          boxSizing: "border-box",
          p: { xs: 3, sm: 4, md: 5 },
          display: "flex",
          flexDirection: "column",
          justifyContent: { xs: "flex-start", md: "space-around" },
          gap: { xs: 2, md: 5 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: 2, sm: 3 },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              textAlign: "center",
              fontSize: { xs: "1.75rem", sm: "2.125rem" },
            }}
          >
            {t("login.title")}
          </Typography>

          <Input
            name="name"
            label={t("login.name")}
            variant="outlined"
            placeholder={t("login.placeholder")}
            type="text"
            value={name}
            onChange={handleChange}
            error={hasNameError}
            helperText={hasNameError ? t("login.required") : ""}
            autoComplete="name"
          />
        </Box>

        <MainButton
          type="submit"
          sx={{
            width: "100%",
            fontSize: { xs: 16, sm: 18 },
            bgcolor: "info.main",
          }}
        >
          {t("login.submit")}
        </MainButton>
      </Box>
    </>
  );
}
