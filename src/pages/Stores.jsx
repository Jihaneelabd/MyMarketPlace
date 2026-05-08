import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLang } from '../hooks';
import { useStore } from '../store/useStore';
import { useFilteredStores } from '../hooks';

export default function Stores() {
  const { t } = useLang();
  const { storeFilters, setStoreFilter } = useStore();
  const filtered = useFilteredStores();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container-low border-b border-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-jakarta text-label-md text-primary uppercase tracking-[0.2em]">Artisan Network</span>
            <h1 className="font-epilogue text-h1 text-on-surface mt-2">{t.stores.title}</h1>
            <p className="font-jakarta text-body-md text-on-surface-variant mt-1">{t.stores.subtitle}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" style={{ fontSize: 18 }}>search</span>
            <input
              type="text"
              placeholder={t.stores.search}
              value={storeFilters.search}
              onChange={(e) => setStoreFilter({ search: e.target.value })}
              className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-5 py-2.5 text-sm font-jakarta text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <select
            value={storeFilters.rating}
            onChange={(e) => setStoreFilter({ rating: Number(e.target.value) })}
            className="bg-surface-container-low border-none rounded-full px-5 py-2.5 text-sm font-jakarta text-on-surface focus:ring-2 focus:ring-primary outline-none cursor-pointer appearance-none"
          >
            <option value={0}>{t.stores.allRatings}</option>
            <option value={4}>{t.stores.rating4}</option>
            <option value={4.5}>{t.stores.rating45}</option>
            <option value={4.8}>{t.stores.rating48}</option>
          </select>
        </div>

        {/* Artisan grid – portrait circles */}
        {filtered.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-12">
            {filtered.map((store, i) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center text-center w-64"
              >
                <Link to={`/stores/${store.id}`}>
                  <div className="w-48 h-48 rounded-full overflow-hidden mb-5 border-8 border-surface-container-high shadow-md group">
                    <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <h4 className="font-epilogue text-h3 text-on-surface mb-1">{store.name}</h4>
                  <p className="font-jakarta text-caption text-secondary uppercase tracking-wider mb-2">{store.category} · {store.location}</p>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <span className="material-symbols-outlined text-orange-400" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-jakarta text-caption font-bold text-on-surface">{store.rating}</span>
                    <span className="font-jakarta text-caption text-on-surface-variant">({store.reviews})</span>
                  </div>
                  <p className="font-jakarta text-body-md text-on-surface-variant italic line-clamp-2">"{store.description}"</p>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <span className="material-symbols-outlined text-on-surface-variant mb-4 block" style={{ fontSize: 56 }}>store_off</span>
            <h3 className="font-epilogue text-h2 text-on-surface mb-2">No artisans found</h3>
            <p className="font-jakarta text-body-md text-on-surface-variant">Try adjusting your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
