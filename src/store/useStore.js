import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products, stores } from '../data/mockData';

export const useStore = create(
  persist(
    (set, get) => ({
      // Theme
      theme: 'light',
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: next });
      },

      // Language
      lang: 'fr',
      setLang: (lang) => {
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        set({ lang });
      },

      // User
      user: null,
      login: (u) => set({ user: u }),
      logout: () => set({ user: null }),

      // Cart
      cart: [],
      addToCart: (p) => set((s) => {
        const ex = s.cart.find((x) => x.id === p.id);
        if (ex) return { cart: s.cart.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) };
        return { cart: [...s.cart, { ...p, qty: 1 }] };
      }),
      cartCount: () => get().cart.reduce((s, p) => s + p.qty, 0),

      // Data
      products,
      stores,

      // Filters
      productFilters: { category: 'all', sort: 'newest', search: '' },
      setProductFilter: (f) => set((s) => ({ productFilters: { ...s.productFilters, ...f } })),

      storeFilters: { category: 'all', rating: 0, search: '' },
      setStoreFilter: (f) => set((s) => ({ storeFilters: { ...s.storeFilters, ...f } })),
    }),
    {
      name: 'san3a',
      partialize: (s) => ({ theme: s.theme, lang: s.lang, user: s.user, cart: s.cart }),
    }
  )
);
