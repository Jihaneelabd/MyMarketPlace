import { motion } from 'framer-motion';
import { useLang } from '../hooks';
import { useStore } from '../store/useStore';
import { useFilteredProducts } from '../hooks';
import ProductCard from '../components/ProductCard';
import { categories } from '../data/mockData';

export default function Products() {
  const { t, lang } = useLang();
  const { productFilters, setProductFilter } = useStore();
  const filtered = useFilteredProducts();

  const sortOptions = [
    { value: 'newest', label: t.filters.newest },
    { value: 'popular', label: t.filters.popular },
    { value: 'priceLow', label: t.filters.priceLow },
    { value: 'priceHigh', label: t.filters.priceHigh },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-surface-container-low border-b border-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-jakarta text-label-md text-primary uppercase tracking-[0.2em]">{t.sections.newArrivals}</span>
            <h1 className="font-epilogue text-h1 text-on-surface mt-2">{t.sections.artisanSelection}</h1>
            <p className="font-jakarta text-body-md text-on-surface-variant mt-1">{filtered.length} pieces available</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" style={{ fontSize: 18 }}>search</span>
            <input
              type="text"
              placeholder={t.filters.search}
              value={productFilters.search}
              onChange={(e) => setProductFilter({ search: e.target.value })}
              className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-5 py-2.5 text-sm font-jakarta text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          {/* Sort */}
          <select
            value={productFilters.sort}
            onChange={(e) => setProductFilter({ sort: e.target.value })}
            className="bg-surface-container-low border-none rounded-full px-5 py-2.5 text-sm font-jakarta text-on-surface focus:ring-2 focus:ring-primary outline-none cursor-pointer appearance-none"
          >
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setProductFilter({ category: 'all' })}
            className={`px-5 py-2 rounded-full font-jakarta text-label-md transition-all ${productFilters.category === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'}`}
          >
            {t.filters.all}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setProductFilter({ category: cat.slug })}
              className={`px-5 py-2 rounded-full font-jakarta text-label-md transition-all ${productFilters.category === cat.slug ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'}`}
            >
              {cat.name[lang] || cat.name.en}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <div className="py-24 text-center">
            <span className="material-symbols-outlined text-on-surface-variant mb-4 block" style={{ fontSize: 56 }}>search_off</span>
            <h3 className="font-epilogue text-h2 text-on-surface mb-2">No products found</h3>
            <p className="font-jakarta text-body-md text-on-surface-variant">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
