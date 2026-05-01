import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  const toggleTheme = () => {
    setMode((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  };

  useEffect(() => {
    localStorage.setItem("theme", mode);

    document.body.style.background =
      mode === "dark" ? "#0b1220" : "#f8fafc";

    document.body.style.color =
      mode === "dark" ? "#ffffff" : "#111827";
  }, [mode]);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);