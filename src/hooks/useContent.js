import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function useContent() {
  const { lang } = useI18n();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    
    const cacheKey = `__CONTENT_CACHE__:${lang}`;
    const cached = window[cacheKey];
    if (cached) {
      if (isMounted) {
        setContent(cached);
        setLoading(false);
      }
      return;
    }
    
    const url = `${import.meta.env.BASE_URL}content.${lang}.json`;
    fetch(url, { cache: 'no-cache' })
      .then((r) => {
        if (!r.ok) throw new Error(`加载失败: ${r.status}`);
        return r.json();
      })
      .then((json) => {
        if (!isMounted) return;
        window[cacheKey] = json;
        setContent(json);
        setLoading(false);
      })
      .catch((e) => {
        if (!isMounted) return;
        // 回退到 zh
        if (lang !== 'zh') {
          fetch(`${import.meta.env.BASE_URL}content.zh.json`)
            .then((r) => r.ok ? r.json() : Promise.reject(new Error('回退加载失败')))
            .then((json) => {
              if (!isMounted) return;
              setContent(json);
              setLoading(false);
            })
            .catch(() => {
              if (!isMounted) return;
              setError(e);
              setLoading(false);
            });
        } else {
          setError(e);
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [lang]);

  return { content, loading, error };
}
