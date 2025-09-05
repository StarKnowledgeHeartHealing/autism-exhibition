import React, { createContext, useContext, useMemo, useState } from 'react';

const I18nContext = createContext({ lang: 'zh', setLang: () => {} });

export function useI18n() {
  return useContext(I18nContext);
}

export default function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'zh');
  const value = useMemo(() => ({ lang, setLang: (l) => { localStorage.setItem('lang', l); setLang(l); } }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}


