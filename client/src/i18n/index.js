import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import fr from './fr.json';
import am from './am.json';
import ar from './ar.json';
import de from './de.json';
import es from './es.json';
import gez from './gez.json';
import ti from './ti.json';
import om from './om.json';
import hi from './hi.json';
import bn from './bn.json';
import ta from './ta.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      am: { translation: am },
      ar: { translation: ar },
      de: { translation: de },
      es: { translation: es },
      gez: { translation: gez },
      ti: { translation: ti },
  om: { translation: om },
  hi: { translation: hi },
  bn: { translation: bn },
  ta: { translation: ta },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
