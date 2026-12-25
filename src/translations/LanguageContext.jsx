import React, { createContext, useState, useContext, useEffect } from 'react';
import esTranslations from './es';
import enTranslations from './en';
import { SITE_METADATA } from '../utils/constants';

// Traducciones disponibles
const translations = {
  es: esTranslations,
  en: enTranslations,
};

// Crear el contexto
const LanguageContext = createContext();

// Hook personalizado para usar el contexto de idioma
export const useLanguage = () => useContext(LanguageContext);

// Proveedor del contexto de idioma
export const LanguageProvider = ({ children }) => {
  // El idioma elegido antes o, en la primera visita, el del navegador
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    if (translations[savedLanguage]) return savedLanguage;
    return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
  });

  // Guardar el idioma en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.title = SITE_METADATA[language].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', SITE_METADATA[language].description);
  }, [language]);

  // Función para cambiar el idioma
  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    }
  };

  // Obtener las traducciones para el idioma actual
  const t = translations[language];  // Valor que proporcionará el contexto
  const contextValue = {
    language,
    changeLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
