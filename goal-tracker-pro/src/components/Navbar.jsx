import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";

import { Link, useLocation } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { text } from "../utils/text";

function Navbar() {
  const location = useLocation();

  const { mode, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLang();

  const items = [
    {
      label: text[lang].dashboard,
      path: "/dashboard",
    },
    {
      label: text[lang].goals,
      path: "/goals",
    },
    {
      label: text[lang].newGoal,
      path: "/goals/new",
    },
    {
      label: text[lang].categories,
      path: "/categories",
    },
    {
      label: text[lang].settings,
      path: "/settings",
    },
  ];

  return (
    <AppBar
      position="static"
      sx={{
        background:
          "linear-gradient(135deg, #0f172a, #111827, #1e1b4b)",
        boxShadow: "0 8px 30px rgba(124,58,237,0.25)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          minHeight: "72px",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            fontWeight: 900,
            fontSize: "1.2rem",
            color: "#8b5cf6",
            letterSpacing: 1,
          }}
        >
          Goal Tracker
        </Box>

        {/* Navigation */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
          }}
        >
          {items.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                sx={{
                  color: active ? "#a78bfa" : "#ffffff",
                  fontWeight: active ? 800 : 500,
                  borderRadius: "12px",
                  px: 2,
                  py: 1,
                  transition: "0.25s ease",
                  transform: active ? "translateY(-2px)" : "none",
                  background: active
                    ? "rgba(124,58,237,0.12)"
                    : "transparent",

                  "&:hover": {
                    color: "#c4b5fd",
                    fontWeight: 800,
                    transform: "translateY(-2px)",
                    background:
                      "rgba(124,58,237,0.12)",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <IconButton
            onClick={toggleTheme}
            sx={{
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {mode === "dark" ? (
              <LightModeIcon />
            ) : (
              <DarkModeIcon />
            )}
          </IconButton>

          <IconButton
            onClick={toggleLang}
            sx={{
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <LanguageIcon />
          </IconButton>

          <Button
            sx={{
              color: "#ffffff",
              fontWeight: 700,
              minWidth: "50px",
            }}
          >
            {lang.toUpperCase()}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;