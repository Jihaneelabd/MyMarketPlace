import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useLang } from '../hooks';
import ProductCard from '../components/ProductCard';

export default function StoreDetail() {
  const { id } = useParams();
  const { stores, products } = useStore();
  const { t } = useLang();
  const store = stores.find((s) => s.id === Number(id));

  if (!store) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <span className="material-symbols-outlined text-on-surface-variant mb-4 block" style={{ fontSize: 64 }}>store_off</span>
        <h2 className="font-epilogue text-h1 text-on-surface mb-4">Store not found</h2>
        <Link to="/stores" className="font-jakarta text-label-md text-primary hover:underline">← Back to stores</Link>
      </div>
    </div>
  );

  const storeProducts = products.filter((p) => store.products.includes(p.id));

  return (
    <div className="min-h-screen bg-background">
      {/* Hero portrait */}
      <div className="bg-surface-container-low py-20 text-center border-b border-outline-variant">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4">
          <div className="w-36 h-36 rounded-full overflow-hidden border-8 border-surface-container-high shadow-xl">
            <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-epilogue text-h1 text-on-surface">{store.name}</h1>
            <p className="font-jakarta text-caption text-secondary uppercase tracking-wider mt-1">{store.category} · {store.location}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-orange-400" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="font-jakarta text-label-md text-on-surface">{store.rating}</span>
            <span className="font-jakarta text-caption text-on-surface-variant">({store.reviews} reviews)</span>
          </div>
          <p className="font-jakarta text-body-lg text-on-surface-variant italic max-w-lg">"{store.description}"</p>
        </motion.div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-epilogue text-h2 text-on-surface mb-8">Artisan Collection</h2>
        {storeProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <p className="font-jakarta text-body-md text-on-surface-variant">No products available yet.</p>
        )}
        <div className="mt-12">
          <Link to="/stores" className="font-jakarta text-label-md text-primary hover:underline flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
            Back to artisans
          </Link>
        </div>
      </div>
    </div>
  );
}
