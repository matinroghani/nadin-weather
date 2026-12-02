import { useEffect, useMemo, useState } from "react";
import { Box, Typography, Link } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useTranslation } from "react-i18next";

import MainImage from "../ui/Image";
import logo from "../../assets/images/appPage/app-logo.svg";

export default function Footer() {
  const { i18n, t } = useTranslation();

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const language = i18n.resolvedLanguage ?? i18n.language;

  const locale = language.startsWith("fa")
    ? "fa-IR"
    : language.startsWith("de")
      ? "de-DE"
      : "en-US";

  const formatters = useMemo(
    () => ({
      time: new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }),
      date: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    }),
    [locale],
  );

  const currentTime = formatters.time.format(now);
  const currentDate = formatters.date.format(now);

  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        p:2,
        background: "var(--mui-palette-layouts-main)",
        boxShadow: "0px -4px 10px -2px #00000026",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          minWidth: 0,
        }}
      >
        <MainImage
          src={logo}
          alt="Application Logo"
          sx={{
            width: 60,
            height: 60,
            objectFit: "contain",
            flexShrink: 0,
          }}
          isAnimated={false}
        />

        <Typography variant="body2" sx={{ fontSize: 14 }}>
          {t("footer.rights")}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: { xs: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            whiteSpace: "nowrap",
          }}
        >
          <EmailOutlinedIcon sx={{ fontSize: 18 }} />

          <Typography variant="body2" sx={{ fontSize: 14 }}>
            {t("footer.contact")}:
          </Typography>

          <Link
            href="mailto:info@nadin.ir"
            underline="hover"
            variant="body2"
            sx={{ fontSize: 14, color: "text.primary" }}
          >
            info@nadin.ir
          </Link>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            whiteSpace: "nowrap",
          }}
        >
          <CalendarTodayOutlinedIcon sx={{ fontSize: 18 }} />

          <Typography
            component="time"
            dateTime={now.toISOString()}
            variant="body2"
            sx={{
              fontSize: 14,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {currentTime} · {currentDate}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
