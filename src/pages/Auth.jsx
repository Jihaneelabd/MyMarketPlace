import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../hooks';
import { useStore } from '../store/useStore';
import { HERO_IMAGE } from '../data/mockData';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { t } = useLang();
  const { login } = useStore();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!isLogin && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    login({ name: form.name || form.email.split('@')[0], email: form.email });
    setLoading(false);
    navigate('/');
  };

  const update = (field) => (e) => { setForm({ ...form, [field]: e.target.value }); setErrors({ ...errors, [field]: '' }); };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img src={HERO_IMAGE} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70 flex flex-col items-center justify-center text-on-primary text-center p-16">
          <Link to="/" className="text-4xl font-bold font-epilogue mb-4">San3a</Link>
          <p className="font-jakarta text-body-lg opacity-80 max-w-sm">
            Authentic artisan marketplace connecting master craftsmen with a global audience.
          </p>
          <div className="mt-16 flex gap-10 text-center">
            {[['500+', 'Artisans'], ['8K+', 'Pieces'], ['50K+', 'Clients']].map(([n, l]) => (
              <div key={l}>
                <div className="font-epilogue text-display text-primary-fixed-dim">{n}</div>
                <div className="font-jakarta text-caption opacity-70 uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 font-jakarta text-label-md text-on-surface-variant hover:text-on-surface mb-10 transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
            Back to San3a
          </Link>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="font-epilogue text-h1 text-on-surface mb-1">
                {isLogin ? t.auth.loginTitle : t.auth.signupTitle}
              </h2>
              <p className="font-jakarta text-body-md text-on-surface-variant mb-8">
                {isLogin ? t.auth.loginSub : t.auth.signupSub}
              </p>

              <div className="space-y-4">
                {!isLogin && (
                  <Field label={t.auth.name} type="text" value={form.name} onChange={update('name')} placeholder="Fatima Ait Ahmed" error={errors.name} />
                )}
                <Field label={t.auth.email} type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" error={errors.email} />
                <Field label={t.auth.password} type="password" value={form.password} onChange={update('password')} placeholder="••••••••" error={errors.password} />
              </div>

              <button
                onClick={submit}
                disabled={loading}
                className="w-full mt-6 px-8 py-4 bg-primary text-on-primary rounded-full font-jakarta text-label-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading && <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />}
                {isLogin ? t.auth.login : t.auth.signup}
              </button>

              <p className="text-center font-jakarta text-body-md text-on-surface-variant mt-6">
                {isLogin ? t.auth.noAccount : t.auth.haveAccount}{' '}
                <button onClick={() => { setIsLogin(!isLogin); setErrors({}); }} className="text-primary font-semibold hover:underline">
                  {isLogin ? t.auth.signup : t.auth.login}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, error }) {
  return (
    <div>
      <label className="block font-jakarta text-label-md text-on-surface mb-1.5">{label}</label>
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        className={`w-full bg-surface-container-low border-none rounded-xl px-5 py-3.5 font-jakarta text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary outline-none transition-all ${error ? 'ring-2 ring-error' : ''}`}
      />
      {error && <p className="font-jakarta text-caption text-error mt-1">{error}</p>}
    </div>
  );
}
