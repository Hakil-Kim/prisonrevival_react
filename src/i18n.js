import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ko from './locales/ko.json';

const supportedLanguages = ['ko', 'en', 'zh', 'es', 'pt', 'tl'];

const localeLoaders = {
  en: () => import('./locales/en.json'),
  zh: () => import('./locales/zh.json'),
  es: () => import('./locales/es.json'),
  pt: () => import('./locales/pt.json'),
  tl: () => import('./locales/tl.json'),
};

// 브라우저 저장소 및 locale 감지를 통한 초기 언어 설정
const getInitialLanguage = () => {
  try {
    const savedLang = localStorage.getItem('user_lang');
    if (savedLang) {
      const primarySaved = savedLang.split('-')[0].toLowerCase();
      if (supportedLanguages.includes(primarySaved)) {
        return primarySaved;
      }
    }
  } catch (e) {
    console.warn('Failed to read language preference from localStorage:', e);
  }

  const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  const primaryLang = browserLang.split('-')[0];
  return supportedLanguages.includes(primaryLang) ? primaryLang : 'en';
};

const initialLanguage = getInitialLanguage();
const initialResources = {
  ko: { translation: ko },
};

if (initialLanguage !== 'ko' && localeLoaders[initialLanguage]) {
  const mod = await localeLoaders[initialLanguage]();
  initialResources[initialLanguage] = { translation: mod.default || mod };
}

const dynamicLocaleBackend = {
  type: 'backend',
  init() {},
  read(language, _namespace, callback) {
    const primary = (language || 'en').split('-')[0].toLowerCase();
    if (primary === 'ko') {
      callback(null, ko);
      return;
    }
    const loader = localeLoaders[primary] || localeLoaders.en;
    loader()
      .then((mod) => callback(null, mod.default || mod))
      .catch((err) => callback(err, null));
  },
};

i18n
  .use(dynamicLocaleBackend)
  .use(initReactI18next)
  .init({
    lng: initialLanguage,
    fallbackLng: 'ko',
    partialBundledLanguages: true,
    resources: initialResources,
    interpolation: {
      escapeValue: false // 리액트는 이미 xss 방지를 하므로 false 설정
    }
  });

// 사용자가 언어를 변경할 때마다 localStorage에 자동 영구 저장
i18n.on('languageChanged', (lng) => {
  try {
    if (lng) {
      const primary = lng.split('-')[0].toLowerCase();
      localStorage.setItem('user_lang', primary);
    }
  } catch (e) {
    console.warn('Failed to save language preference to localStorage:', e);
  }
});

export default i18n;
