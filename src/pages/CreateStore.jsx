import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../hooks';
import { categories } from '../data/mockData';

const STEPS = 4;

export default function CreateStore() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', city: '', imageUrl: '', bannerUrl: '', category: '', phone: '', whatsapp: '', instagram: '' });

  const go = (next) => { setDir(next > step ? 1 : -1); setStep(next); };
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  const handleSubmit = async () => {
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 2000));
    navigate('/stores');
  };

  const stepLabels = [t.createStore.step1, t.createStore.step2, t.createStore.step3, t.createStore.step4];

  if (success) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-12">
        <span className="material-symbols-outlined text-primary mb-6 block" style={{ fontSize: 80, fontVariationSettings: "'FILL' 1" }}>storefront</span>
        <h2 className="font-epilogue text-h1 text-on-surface mb-3">Store created!</h2>
        <p className="font-jakarta text-body-md text-on-surface-variant">Redirecting to artisans...</p>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="max-w-2xl mx-auto px-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="font-jakarta text-label-md text-primary uppercase tracking-[0.2em]">Artisan Network</span>
          <h1 className="font-epilogue text-h1 text-on-surface mt-3 mb-2">{t.createStore.title}</h1>
          <p className="font-jakarta text-body-md text-on-surface-variant">{t.createStore.sub}</p>
        </motion.div>

        {/* Stepper */}
        <div className="flex items-center mb-10">
          {stepLabels.map((label, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5">
                <motion.div
                  animate={{
                    backgroundColor: i <= step ? '#502c12' : '#f6ece7',
                    color: i <= step ? '#ffffff' : '#83746c',
                    scale: i === step ? 1.1 : 1,
                  }}
                  className="w-9 h-9 rounded-full flex items-center justify-center font-jakarta text-label-md border-2 transition-colors"
                  style={{ borderColor: i <= step ? '#502c12' : '#d5c3b9' }}
                >
                  {i < step
                    ? <span className="material-symbols-outlined" style={{ fontSize: 16 }}>check</span>
                    : i + 1}
                </motion.div>
                <span className={`text-[11px] font-jakarta hidden sm:block font-semibold ${i === step ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
              </div>
              {i < STEPS - 1 && (
                <div className="flex-1 h-0.5 mx-2 rounded-full transition-all duration-500"
                  style={{ backgroundColor: i < step ? '#502c12' : '#d5c3b9' }} />
              )}
            </div>
          ))}
        </div>

        {/* Step card */}
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-8 min-h-[340px] relative overflow-hidden shadow-sm">
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={step}
              custom={dir}
              initial={{ x: dir * 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -40, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {step === 0 && (
                <div className="space-y-4">
                  <h3 className="font-epilogue text-h2 text-on-surface mb-6">{t.createStore.step1}</h3>
                  <StoreField label={t.createStore.storeName} value={form.name} onChange={update('name')} placeholder="Maison Berbère" />
                  <div>
                    <label className="block font-jakarta text-label-md text-on-surface mb-1.5">{t.createStore.storeDesc}</label>
                    <textarea value={form.description} onChange={update('description')} rows={3} placeholder="Describe your store..."
                      className="w-full bg-surface-container-low border-none rounded-xl px-5 py-3 font-jakarta text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary outline-none resize-none" />
                  </div>
                  <StoreField label={t.createStore.city} value={form.city} onChange={update('city')} placeholder="Marrakesh" />
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-epilogue text-h2 text-on-surface mb-6">{t.createStore.step2}</h3>
                  <StoreField label={t.createStore.imageUrl} value={form.imageUrl} onChange={update('imageUrl')} placeholder="https://..." />
                  <StoreField label={t.createStore.bannerUrl} value={form.bannerUrl} onChange={update('bannerUrl')} placeholder="https://..." />
                  {form.imageUrl && (
                    <img src={form.imageUrl} alt="" className="w-20 h-20 rounded-full object-cover border-4 border-surface-container-high mt-2"
                      onError={(e) => e.target.style.display = 'none'} />
                  )}
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-epilogue text-h2 text-on-surface mb-6">{t.createStore.step3}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => (
                      <motion.button
                        key={cat.id}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setForm({ ...form, category: cat.slug })}
                        className={`relative overflow-hidden rounded-xl border-2 transition-all text-left ${form.category === cat.slug ? 'border-primary' : 'border-outline-variant hover:border-outline'}`}
                      >
                        <div className="h-24 relative">
                          <img src={cat.image} alt={cat.name.en} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                            <span className="font-epilogue text-white text-sm font-semibold">{cat.name[lang] || cat.name.en}</span>
                          </div>
                        </div>
                        {form.category === cat.slug && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-on-primary" style={{ fontSize: 12 }}>check</span>
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-epilogue text-h2 text-on-surface mb-6">{t.createStore.step4}</h3>
                  <StoreField label={t.createStore.phone} value={form.phone} onChange={update('phone')} placeholder="+212 6 00 00 00 00" icon="phone" />
                  <StoreField label={t.createStore.whatsapp} value={form.whatsapp} onChange={update('whatsapp')} placeholder="+212 6 00 00 00 00" icon="chat" />
                  <StoreField label={t.createStore.instagram} value={form.instagram} onChange={update('instagram')} placeholder="@mystore" icon="photo_camera" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          {step > 0 ? (
            <button onClick={() => go(step - 1)}
              className="px-6 py-3 border-2 border-outline-variant text-primary rounded-full font-jakarta text-label-md hover:bg-surface-container-high transition-all">
              {t.createStore.back}
            </button>
          ) : <div />}

          {step < STEPS - 1 ? (
            <button onClick={() => go(step + 1)}
              className="px-8 py-3 bg-primary text-on-primary rounded-full font-jakarta text-label-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-2">
              {t.createStore.next}
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
          ) : (
            <button onClick={handleSubmit}
              className="px-8 py-3 bg-primary text-on-primary rounded-full font-jakarta text-label-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>storefront</span>
              {t.createStore.submit}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StoreField({ label, value, onChange, placeholder, icon }) {
  return (
    <div>
      <label className="block font-jakarta text-label-md text-on-surface mb-1.5">{label}</label>
      <div className="relative">
        {icon && <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" style={{ fontSize: 18 }}>{icon}</span>}
        <input type="text" value={value} onChange={onChange} placeholder={placeholder}
          className={`w-full bg-surface-container-low border-none rounded-xl py-3 font-jakarta text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary outline-none ${icon ? 'pl-10 pr-5' : 'px-5'}`} />
      </div>
    </div>
  );
}
