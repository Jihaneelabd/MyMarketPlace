import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLang } from '../hooks';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import StoreCard from '../components/StoreCard';
import { HERO_IMAGE, categories } from '../data/mockData';

/* ─── Hero ─────────────────────────────────────────────── */
function Hero({ t }) {
  return (
    <section className="relative h-[870px] flex items-center overflow-hidden bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">

        {/* Left text */}
        <div className="md:col-span-6 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-fixed-dim text-on-primary-fixed rounded-full mb-6">
              <span className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="font-jakarta text-label-md">{t.hero.badge}</span>
            </div>

            <h1 className="font-epilogue text-display text-on-surface mb-6">
              {t.hero.title}{' '}
              <span className="text-secondary italic">{t.hero.highlight}</span>
            </h1>

            <p className="font-jakarta text-body-lg text-on-surface-variant mb-10 max-w-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <button className="px-8 py-4 bg-primary text-on-primary rounded-full font-jakarta text-label-md hover:shadow-lg transition-all active:scale-95">
                  {t.hero.cta}
                </button>
              </Link>
              <Link to="/stores">
                <button className="px-8 py-4 border-2 border-outline-variant text-primary rounded-full font-jakarta text-label-md hover:bg-surface-container-high transition-all">
                  {t.hero.cta2}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right image */}
        <div className="md:col-span-6 relative h-full">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative w-full aspect-square md:aspect-auto md:h-[716px]"
          >
            <img
              src={HERO_IMAGE}
              alt="Moroccan artisan workshop"
              className="w-full h-full object-cover rounded-[3rem] shadow-2xl"
            />
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 p-6 bg-white/80 backdrop-blur-xl rounded-xl shadow-xl max-w-xs hidden lg:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: 20 }}>brush</span>
                </div>
                <span className="font-epilogue text-h3 text-on-surface">{t.hero.spotlight}</span>
              </div>
              <p className="font-jakarta text-caption text-on-surface-variant">{t.hero.spotlightText}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Bento Categories Grid ─────────────────────────────── */
function CategoriesSection({ t }) {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-epilogue text-h1 text-on-surface">{t.sections.collections}</h2>
          <p className="font-jakarta text-body-md text-on-surface-variant mt-1">{t.sections.collectionsSubtitle}</p>
        </div>
        <Link to="/products" className="flex items-center gap-2 text-primary font-jakarta text-label-md hover:underline">
          {t.sections.viewAll}
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
        {/* Large card: rugs */}
        <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-xl">
          <img
            src={categories[0].image}
            alt={categories[0].name.en}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
            <span className="font-jakarta text-label-md mb-2 opacity-80 uppercase tracking-widest">{categories[0].label}</span>
            <h3 className="font-epilogue text-h2 mb-4">{categories[0].name.en}</h3>
            <Link to="/products" className="px-6 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full w-fit hover:bg-white/40 transition-all font-jakarta text-label-md">
              Explore
            </Link>
          </div>
        </div>

        {/* Ceramic Art */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-xl">
          <img src={categories[1].image} alt={categories[1].name.en} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
            <h3 className="font-epilogue text-h3 mb-1">{categories[1].name.en}</h3>
            <p className="font-jakarta text-caption mb-2 opacity-80">{categories[1].label}</p>
          </div>
        </div>

        {/* Leather */}
        <div className="group relative overflow-hidden rounded-xl">
          <img src={categories[2].image} alt={categories[2].name.en} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
            <h3 className="font-epilogue text-h3">{categories[2].name.en}</h3>
          </div>
        </div>

        {/* Lighting */}
        <div className="group relative overflow-hidden rounded-xl">
          <img src={categories[3].image} alt={categories[3].name.en} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
            <h3 className="font-epilogue text-h3">{categories[3].name.en}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Product Grid ─────────────────────────────────────── */
function ProductsSection({ t, products }) {
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);
  const display = newProducts.length >= 4 ? newProducts : products.slice(0, 4);

  return (
    <section className="py-20 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-jakarta text-primary text-label-md uppercase tracking-[0.2em]">{t.sections.newArrivals}</span>
          <h2 className="font-epilogue text-h1 mt-4 text-on-surface">{t.sections.artisanSelection}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <div className="text-center mt-12">
          <Link to="/products">
            <button className="px-8 py-4 border-2 border-outline-variant text-primary rounded-full font-jakarta text-label-md hover:bg-surface-container-high transition-all">
              View all products
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Stores Horizontal Scroll ──────────────────────────── */
function StoresSection({ t, stores }) {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="font-epilogue text-h1 text-on-surface">{t.sections.handsTitle}</h2>
          <p className="font-jakarta text-body-md text-on-surface-variant max-w-xl mt-4">{t.sections.handsSubtitle}</p>
        </div>
        <Link
          to="/stores"
          className="hidden sm:flex items-center gap-2 text-primary font-jakarta text-label-md hover:underline shrink-0"
        >
          View all stores
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </Link>
      </div>

      <div className="flex gap-8 overflow-x-auto pb-10 no-scrollbar px-6 md:px-[max(1.5rem,calc((100%-80rem)/2))]">
        {stores.map((store, i) => (
          <motion.div
            key={store.id}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="shrink-0 w-72 text-center"
          >
            <Link to={`/stores/${store.id}`} className="block group">
              {/* Portrait circle */}
              <div className="aspect-square rounded-full overflow-hidden mb-6 border-8 border-surface-container-high mx-auto w-full max-w-[200px]">
                <img
                  src={store.image}
                  alt={store.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h4 className="font-epilogue text-h3 text-on-surface mb-1 group-hover:text-secondary transition-colors">
                {store.name}
              </h4>
              <p className="font-jakarta text-caption text-secondary uppercase tracking-wider mb-2">
                {store.category} · {store.location}
              </p>
              <div className="flex items-center justify-center gap-1 mb-3">
                <span className="material-symbols-outlined text-orange-400" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-jakarta text-caption font-bold text-on-surface">{store.rating}</span>
                <span className="font-jakarta text-caption text-on-surface-variant">({store.reviews})</span>
              </div>
              <p className="font-jakarta text-body-md text-on-surface-variant italic line-clamp-2">
                "{store.description}"
              </p>

              {/* Visit store pill */}
              <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-outline-variant text-primary font-jakarta text-label-md group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-all">
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>storefront</span>
                Visit store
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Mobile "view all" */}
      <div className="sm:hidden text-center mt-4">
        <Link to="/stores" className="font-jakarta text-label-md text-primary hover:underline inline-flex items-center gap-1">
          View all stores
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}

/* ─── Newsletter CTA ────────────────────────────────────── */
function NewsletterSection({ t }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-primary text-on-primary rounded-[2.5rem] p-12 md:p-24 relative overflow-hidden text-center">
        <div className="relative z-10">
          <span className="material-symbols-outlined mb-6 block" style={{ fontSize: 64 }}>auto_awesome</span>
          <h2 className="font-epilogue text-display mb-6">{t.sections.joinTitle}</h2>
          <p className="font-jakarta text-body-lg mb-10 max-w-xl mx-auto opacity-80">{t.sections.joinSubtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white outline-none font-jakarta"
              placeholder={t.sections.emailPlaceholder}
              type="email"
            />
            <button className="px-8 py-4 bg-white text-primary rounded-full font-jakarta text-label-md hover:bg-orange-50 transition-all">
              {t.sections.subscribe}
            </button>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none" />
      </div>
    </section>
  );
}

/* ─── Page ──────────────────────────────────────────────── */
export default function Landing() {
  const { t } = useLang();
  const { products, stores } = useStore();

  return (
    <div>
      <Hero t={t} />
      <CategoriesSection t={t} />
      <ProductsSection t={t} products={products} />
      <StoresSection t={t} stores={stores} />
      <NewsletterSection t={t} />
    </div>
  );
}
