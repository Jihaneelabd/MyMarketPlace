import { Link } from 'react-router-dom';
import { useLang } from '../hooks';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-stone-100 w-full py-12 border-t border-stone-200 font-jakarta text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
        <div className="space-y-4">
          <span className="text-lg font-bold text-orange-950 font-epilogue">San3a</span>
          <p className="text-stone-500">{t.footer.tagline}</p>
          <div className="flex gap-3">
            {['share', 'thumb_up', 'public'].map((icon) => (
              <a key={icon} href="#" className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-stone-600">
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-orange-900 uppercase tracking-widest text-[10px]">{t.footer.shop}</h4>
          {['Ceramics', 'Rugs', 'Leather', 'Jewelry'].map((item) => (
            <Link key={item} to="/products" className="text-stone-500 hover:text-orange-700 hover:translate-x-1 transition-all inline-block">{item}</Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-orange-900 uppercase tracking-widest text-[10px]">{t.footer.info}</h4>
          {['Terms', 'Privacy', 'Shipping', 'Wholesale'].map((item) => (
            <a key={item} href="#" className="text-stone-500 hover:text-orange-700 hover:translate-x-1 transition-all inline-block">{item}</a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-orange-900 uppercase tracking-widest text-[10px]">{t.footer.contact}</h4>
          <p className="text-stone-500">123 Medina Alley,<br />Fez, Morocco 30000</p>
          <p className="text-stone-500">support@san3a.ma</p>
          <a href="#" className="text-orange-800 font-medium underline">Contact Support</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-stone-400">© {new Date().getFullYear()} San3a. {t.footer.rights}</p>
        <div className="flex items-center gap-5 text-stone-400">
          {['payments', 'lock', 'local_shipping'].map((icon) => (
            <span key={icon} className="material-symbols-outlined" style={{ fontSize: 20 }}>{icon}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
