import { createContext, useEffect, useState } from "react";
import { translations } from "./index";


// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext();


// eslint-disable-next-line react/prop-types
export default function LanguageProvider({ children }) {


  const getDefaultLanguage = () => {

    const savedLanguage = localStorage.getItem("language");

    if (savedLanguage) {
      return savedLanguage;
    }


    const browserLanguage = navigator.language;


    if (browserLanguage.startsWith("uk")) {
      return "ua";
    }


    return "en";
  };


  const [lang, setLang] = useState(getDefaultLanguage);



  useEffect(() => {

    localStorage.setItem(
      "language",
      lang
    );


    document.documentElement.lang =
      lang === "ua"
        ? "uk"
        : "en";


  }, [lang]);



  const t = translations[lang];



  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
      }}
    >

      {children}

    </LanguageContext.Provider>
  );
}