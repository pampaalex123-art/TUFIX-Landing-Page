import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

const APP_URL = "https://tufix.vercel.app";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shadow-2xl">
        <div className="flex items-center gap-3 min-w-0">
          <div className="tufix-gradient w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-tufix-purple/20 shrink-0">
            TF
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">TUFIX</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#how-it-works" className="hover:text-white transition-colors">{t.nav.howItWorks}</a>
          <a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a>
          <a href="#security" className="hover:text-white transition-colors">{t.nav.security}</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <div className="flex items-center gap-1 sm:gap-2 bg-white/5 rounded-lg p-1">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'en' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('es')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'es' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}
              aria-pressed={language === 'es'}
            >
              ES
            </button>
          </div>

          <a
            href={APP_URL}
            className="inline-flex items-center rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-900 shadow-lg transition-all hover:bg-slate-100 sm:px-5"
          >
            {t.nav.openApp}
          </a>
        </div>
      </div>
    </motion.header>
  );
}
