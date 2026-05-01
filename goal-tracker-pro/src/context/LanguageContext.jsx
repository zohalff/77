import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en";
  });

  const toggleLang = () => {
    setLang((prev) =>
      prev === "en" ? "fa" : "en"
    );
  };

  useEffect(() => {
    localStorage.setItem("lang", lang);

    document.documentElement.dir =
      lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        toggleLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);