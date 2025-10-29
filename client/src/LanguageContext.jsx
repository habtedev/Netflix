import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Try to load from localStorage, default to English
  const [language, setLanguage] = useState(() => localStorage.getItem("netflixLang") || "en");

  useEffect(() => {
    localStorage.setItem("netflixLang", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
