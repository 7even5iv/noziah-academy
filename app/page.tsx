'use client';

import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FaCheckCircle,
  FaGem,
  FaArrowRight,
  FaShieldAlt,
  FaUsers,
  FaAward,
  FaGlobeAfrica,
  FaGlassCheers,
  FaHotel,
  FaPlane,
  FaQuoteLeft,
  FaChartLine,
  FaHandshake,
  FaGraduationCap,
  FaStar
} from 'react-icons/fa';

export default function HomePage() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const isStatsInView = useInView(statsRef, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const [counters, setCounters] = useState({
    students: 0,
    partners: 0,
    events: 0,
    satisfaction: 0
  });

  useEffect(() => {
    if (isStatsInView) {
      const duration = 2000;
      const targets = { students: 5000, partners: 45, events: 120, satisfaction: 98 };
      let startTimestamp: number | null = null;

      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        setCounters({
          students: Math.floor(progress * targets.students),
          partners: Math.floor(progress * targets.partners),
          events: Math.floor(progress * targets.events),
          satisfaction: Math.floor(progress * targets.satisfaction)
        });

        if (progress < 1) window.requestAnimationFrame(step);
      };

      window.requestAnimationFrame(step);
    }
  }, [isStatsInView]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const  // ← Correction : remplacement du tableau par as const
      }
    }
  };

  const pillars = [
    {
      title: "Rigueur Internationale",
      description: "Des standards d'excellence calqués sur les plus grandes institutions mondiales.",
      icon: FaCheckCircle,
      gradient: "from-gold/20 to-transparent"
    },
    {
      title: "Chaleur Africaine",
      description: "Un accueil authentique, chaleureux et profondément humain.",
      icon: FaGlobeAfrica,
      gradient: "from-gold/20 to-transparent"
    },
    {
      title: "Savoir-être de Luxe",
      description: "La maîtrise absolue du protocole et de l'étiquette haut de gamme.",
      icon: FaGem,
      gradient: "from-gold/20 to-transparent"
    },
    {
      title: "Élégance Africaine",
      description: "Valoriser notre culture à travers une posture et une image raffinées.",
      icon: FaAward,
      gradient: "from-gold/20 to-transparent"
    }
  ];

  return (
    <motion.main
      className="bg-black text-white overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Hero />

      {/* 2. PHILOSOPHIE */}
      <section className="relative py-32 text-center px-6 overflow-hidden">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/20 blur-[120px]" />
        </motion.div>

        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-8 block"
          >
            Notre Philosophie
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-7xl font-serif max-w-5xl mx-auto leading-tight mb-12"
          >
            L'art de recevoir n'est pas un métier, <br />
            <span className="text-gradient-gold italic">c'est une vocation.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="w-12 h-px bg-gold/30" />
            <span className="text-gray-500 font-light tracking-[0.3em] uppercase text-[10px]">Yaoundé — Abidjan — Paris</span>
            <div className="w-12 h-px bg-gold/30" />
          </motion.div>
        </div>
      </section>

      {/* 3. ADN NOZIAH */}
      <section ref={sectionRef} className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ y: -10 }}
                className="group p-10 bg-white/5 border border-white/10 rounded-2xl text-center hover:border-gold/40 transition-all duration-500 shadow-2xl"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-all duration-500">
                  <pillar.icon className="text-gold group-hover:text-black text-2xl transition-colors" />
                </div>
                <h3 className="text-xl font-serif mb-4 uppercase tracking-tighter">{pillar.title}</h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STATISTIQUES COMPTEURS */}
      <section ref={statsRef} className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {Object.entries({
            "Talents Formés": { val: counters.students, sfx: "+" },
            "Partenaires": { val: counters.partners, sfx: "" },
            "Événements": { val: counters.events, sfx: "+" },
            "Satisfaction": { val: counters.satisfaction, sfx: "%" }
          }).map(([label, data], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-serif text-gradient-gold mb-2 font-bold">
                {data.val}{data.sfx}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. BRANDS */}
      <section className="py-32 bg-black text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-600 text-[10px] uppercase tracking-[0.5em] mb-16 font-bold italic"
        >
          L'excellence au service des plus grandes maisons
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap justify-center gap-12 md:gap-20 px-6 grayscale opacity-40 hover:opacity-100 transition-opacity duration-1000"
        >
          {["CHANEL", "DIOR", "ROLEX", "CARTIER", "LOUIS VUITTON", "HERMÈS"].map((brand, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.05, color: "#FFD700" }}
              className="text-sm md:text-xl font-serif tracking-[0.3em] text-white transition-all duration-300 cursor-default"
            >
              {brand}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* 6. CTA FINAL FLOATING CARD STYLE */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", damping: 25 }}
            className="relative rounded-[3rem] border border-gold/20 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl p-12 md:p-24 text-center overflow-hidden shadow-2xl shadow-black/50 hover:shadow-gold/5 transition-shadow duration-700"
          >
            {/* Effet de brillance animé */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/5 to-gold/0"
              />
            </div>

            <FaQuoteLeft className="text-gold/20 text-5xl mx-auto mb-10" />

            <h2 className="text-4xl md:text-7xl font-serif mb-10 leading-tight">
              L'aventure commence <br /> <span className="text-gradient-gold italic">maintenant.</span>
            </h2>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/recrutement" className="bg-gold text-black px-12 py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-all shadow-lg shadow-gold/20 inline-block">
                  Postuler à l'Academy
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/investir" className="border border-gold text-gold px-12 py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all inline-block">
                  Dossier Investisseur
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
}