import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);
  return { lang: language, setLanguage };
}
