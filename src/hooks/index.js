import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { translations } from '../data/mockData';

export function useLang() {
  const { lang, setLang } = useStore();
  const t = translations[lang] || translations.fr;
  const isRTL = lang === 'ar';
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);
  return { lang, setLang, t, isRTL };
}

export function useTheme() {
  const { theme, toggleTheme } = useStore();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  return { theme, toggleTheme, isDark: theme === 'dark' };
}

export function useFilteredProducts() {
  const { products, productFilters: f } = useStore();
  return products.filter((p) => {
    if (f.category !== 'all' && p.categorySlug !== f.category) return false;
    if (f.search && !p.name.toLowerCase().includes(f.search.toLowerCase()) && !p.artisan.toLowerCase().includes(f.search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (f.sort === 'popular') return b.popularity - a.popularity;
    if (f.sort === 'priceLow') return a.price - b.price;
    if (f.sort === 'priceHigh') return b.price - a.price;
    return b.id - a.id;
  });
}

export function useFilteredStores() {
  const { stores, storeFilters: f } = useStore();
  return stores.filter((s) => {
    if (f.category !== 'all' && s.category.toLowerCase() !== f.category.toLowerCase()) return false;
    if (f.rating > 0 && s.rating < f.rating) return false;
    if (f.search && !s.name.toLowerCase().includes(f.search.toLowerCase()) && !s.location.toLowerCase().includes(f.search.toLowerCase())) return false;
    return true;
  });
}
