import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function StoreCard({ store, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="flex flex-col items-center text-center w-72 shrink-0"
    >
      <Link to={`/stores/${store.id}`} className="block w-full">
        {/* Circle portrait */}
        <div className="aspect-square rounded-full overflow-hidden mb-5 border-8 border-surface-container-high shadow-md w-full max-w-[260px] mx-auto group">
          <img
            src={store.image}
            alt={store.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        {/* Info */}
        <h4 className="font-epilogue text-h3 text-on-surface mb-1">{store.name}</h4>
        <p className="font-jakarta text-caption text-secondary uppercase tracking-wider mb-3">{store.category} · {store.location}</p>
        <div className="flex items-center justify-center gap-1 mb-3">
          <span className="material-symbols-outlined text-orange-400" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="font-jakarta text-caption font-bold text-on-surface">{store.rating}</span>
          <span className="font-jakarta text-caption text-on-surface-variant">({store.reviews})</span>
        </div>
        <p className="font-jakarta text-body-md text-on-surface-variant italic line-clamp-2">"{store.description}"</p>
      </Link>
    </motion.div>
  );
}
