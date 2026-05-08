import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useLang } from '../hooks';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useStore();
  const { t } = useLang();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Authentic badge */}
        {product.isAuthentic && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
            <span className="material-symbols-outlined text-indigo-700" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>verified</span>
            <span className="font-jakarta text-caption text-on-surface">{t.product.authentic}</span>
          </div>
        )}
        {/* Add to cart on hover */}
        <motion.button
          onClick={() => addToCart(product)}
          className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 text-primary shadow-md"
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add_shopping_cart</span>
        </motion.button>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-1.5">
          <h3 className="font-epilogue text-h3 text-on-surface leading-snug">{product.name}</h3>
          <span className="font-jakarta text-label-md text-secondary shrink-0 ml-2">{product.price} {t.product.mad}</span>
        </div>
        <p className="font-jakarta text-caption text-on-surface-variant mb-3">{product.artisan}</p>
        <div className="flex items-center gap-1 text-orange-500">
          <span className="material-symbols-outlined text-sm" style={{ fontSize: 14, fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="font-jakarta text-caption font-bold text-on-surface">{product.rating}</span>
          <span className="font-jakarta text-caption text-on-surface-variant">({product.reviews} {t.product.reviews})</span>
        </div>
      </div>
    </motion.div>
  );
}
