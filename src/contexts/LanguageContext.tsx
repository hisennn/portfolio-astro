import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Language = "pt" | "en";

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: "pt",
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");

  useEffect(() => {
    setLanguageState(document.documentElement.lang === "en" ? "en" : "pt");
  }, []);

  function setLanguage(next: Language) {
    setLanguageState(next);
    document.documentElement.lang = next === "en" ? "en" : "pt-BR";
    try { localStorage.setItem("language", next); } catch {}
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
