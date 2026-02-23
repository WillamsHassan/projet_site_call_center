import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false,
    },
    resources: {
      fr: {
        translation: {
          home: "Accueil",
          services: "Services",
          projets: "Projets",
          contact: "Contact",
        },
      },
      en: {
        translation: {
          home: "Home",
          services: "Services",
          projets: "Projects",
          contact: "Contact",
        },
      },
    },
  });

export default i18n;