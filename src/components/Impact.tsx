import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const APP_URL = "https://tufix.vercel.app";

export default function Impact() {
  const { t } = useLanguage();

  return (
    <section id="impact" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-[1.05] text-slate-900 mb-8">
            {t.impact.title.split('{highlight}')[0]}
            <span className="tufix-text-gradient">{t.impact.highlight}</span>
          </h2>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t.impact.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={APP_URL}
              className="inline-flex items-center gap-3 rounded-2xl bg-slate-900 px-8 py-4 text-base font-bold text-white shadow-xl shadow-slate-900/15 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tufix-purple/30"
            >
              {t.impact.cta}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="mt-24 relative max-w-4xl mx-auto">
          <div className="tufix-gradient w-full h-1 rounded-full opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6">
            <span className="font-display font-bold text-sm tracking-tight text-slate-300">TUFIX</span>
          </div>
        </div>
      </div>
    </section>
  );
}
