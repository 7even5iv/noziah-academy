// app/about/page.tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import {
    FaGem,
    FaCrown,
    FaArrowRight,
    FaGlobeAfrica,
    FaCheckCircle,
    FaQuoteLeft,
    FaPlaneDeparture,
    FaHotel,
    FaStar
} from 'react-icons/fa';
import { MdHistory, MdStars } from 'react-icons/md';

export default function AboutPage() {
    const mainRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(mainRef, { once: true, amount: 0.2 });

    // LES 4 PILIERS (Page 11 du PDF)
    const pillars = [
        { title: "Rigueur Internationale", description: "Des standards calqués sur le luxe et l'aviation française.", icon: FaCheckCircle },
        { title: "Chaleur Africaine", description: "Un accueil authentique qui vient du cœur.", icon: FaGlobeAfrica },
        { title: "Savoir-être Luxe", icon: FaGem, description: "Maîtrise du protocole et de l'étiquette VIP." },
        { title: "Élégance Africaine", icon: FaCrown, description: "Valoriser l'identité africaine dans l'art du service." }
    ];

    const goals = [
        "Créer une école panafricaine du service et du savoir-être",
        "Valoriser l'identité africaine dans l'art du service",
        "Créer des emplois durables et qualifiés pour la jeunesse",
        "Devenir une académie de référence pour les hôtels et institutions"
    ];

    const sectors = [
        { icon: FaHotel, label: "Hôtellerie", bg: "black", text: "white" },
        { icon: FaPlaneDeparture, label: "Aéroports", bg: "yellow", text: "black" },
        { icon: FaCrown, label: "Institutions", bg: "yellow", text: "black" },
        { icon: FaGlobeAfrica, label: "Événements", bg: "black", text: "white" }
    ];

    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden">

            {/* 1. HERO : L'IDENTITÉ */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070"
                        alt="Prestige Africain"
                        className="w-full h-full object-cover opacity-50 md:grayscale-[30%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black" />
                    {/* Effet de lumière dorée */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-yellow-500/30 via-transparent to-transparent rounded-full blur-3xl animate-pulse-slow" />
                    </div>
                </div>

                <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block mb-4 sm:mb-6">
                            <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                            <span className="text-yellow-500 text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-light flex items-center justify-center gap-2">
                                Yaoundé — Abidjan — Paris
                            </span>
                            <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-tight mb-6 sm:mb-8 px-4">
                            L'Art du Service <br />
                            <span className="text-gradient-gold italic font-light tracking-tighter">
                                Haut de Gamme Africain
                            </span>
                        </h1>

                        <p className="text-gray-400 text-base sm:text-lg md:text-xl lg:text-2xl font-light italic max-w-2xl mx-auto px-4">
                            "Former ici, Réussir ici, Briller en Afrique"
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 2. LA FONDATRICE : NELLY NGUELET */}
            <section ref={mainRef} className="px-4 sm:px-6 md:px-20 max-w-7xl mx-auto py-16 sm:py-20 md:py-24 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Portrait avec bordure dorée */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] border border-yellow-500/20 rounded-xl p-3 sm:p-4 bg-gradient-to-br from-zinc-900/50 to-black/50">
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2070"
                                alt="Nelly Nguelet - Fondatrice NOZIAH Academy"
                                className="w-full h-full object-cover md:grayscale md:hover:grayscale-0 transition-all duration-700 rounded-lg"
                            />
                        </div>
                        <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 sm:p-6 md:p-8 text-black shadow-xl hidden md:block rounded-xl">
                            <p className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider">Expertise</p>
                            <p className="text-sm sm:text-base md:text-lg font-serif italic">Salon VIP 200 Paris CDG</p>
                        </div>
                    </motion.div>

                    {/* Texte Histoire */}
                    <div className="space-y-6 sm:space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="gold-line w-8 sm:w-10" />
                            <span className="text-yellow-500 uppercase tracking-[0.25em] text-[9px] sm:text-[10px] font-bold flex items-center gap-2">
                                <MdStars className="text-sm sm:text-base" /> Message de la fondatrice
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic">
                            Nelly <span className="text-white not-italic">NGUELET</span>
                        </h2>

                        <div className="space-y-4 sm:space-y-6 text-gray-400 font-light leading-relaxed text-sm sm:text-base md:text-lg">
                            <p>
                                Avec un parcours solide forgé entre l'aviation de luxe (Hôtesse de l'air long-courrier) et l'hôtellerie de prestige en France, Nelly a une vision claire : transmettre l'élégance internationale au cœur de l'Afrique.
                            </p>
                            <p>
                                Son expertise du service international, acquise dans les salons les plus prestigieux de Paris CDG, est aujourd'hui le socle de la <strong className="text-yellow-500">NOZIAH Academy</strong>.
                            </p>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-500/10 to-transparent p-5 sm:p-6 md:p-8 border-l-2 border-yellow-500 rounded-r-xl">
                            <FaQuoteLeft className="text-yellow-500 mb-3 sm:mb-4 opacity-50 text-xl sm:text-2xl" />
                            <p className="italic font-serif text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
                                "Ma vision est de transmettre et de valoriser l'élégance africaine dans chaque interaction, pour faire rayonner nos talents à travers le continent."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. LA VISION ACADEMY */}
            <section className="bg-gradient-to-b from-black to-[#0a0a0a] py-16 sm:py-20 md:py-24 lg:py-32 border-y border-yellow-500/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Colonne gauche - Texte */}
                        <div>
                            <div className="flex items-center gap-3 mb-4 sm:mb-6">
                                <div className="gold-line w-8 sm:w-10" />
                                <span className="text-yellow-500 uppercase tracking-[0.25em] text-[9px] sm:text-[10px] font-bold">
                                    Objectifs Continentaux
                                </span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 sm:mb-8 leading-tight">
                                Devenir le <span className="text-gradient-gold">Label de référence</span>
                            </h2>
                            <ul className="grid gap-4 sm:gap-5 md:gap-6">
                                {goals.map((goal, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1, duration: 0.4 }}
                                        viewport={{ once: true }}
                                        className="flex items-start gap-3 sm:gap-4 text-gray-400 font-light text-sm sm:text-base"
                                    >
                                        <FaCheckCircle className="text-yellow-500 mt-0.5 shrink-0 text-sm sm:text-base" />
                                        <span>{goal}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Colonne droite - Secteurs */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {sectors.map((sector, idx) => {
                                const Icon = sector.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: idx * 0.1, duration: 0.4 }}
                                        viewport={{ once: true }}
                                        className={`p-6 sm:p-8 flex flex-col items-center justify-center text-center rounded-xl transition-all duration-500 hover:scale-105 ${sector.bg === 'yellow'
                                                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                                                : 'bg-gradient-to-br from-zinc-900/50 to-black/50 border border-yellow-500/20 text-white'
                                            }`}
                                    >
                                        <Icon className={`text-2xl sm:text-3xl mb-3 sm:mb-4 ${sector.bg === 'yellow' ? 'text-black' : 'text-yellow-500'}`} />
                                        <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider">{sector.label}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. LES 4 PILIERS */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-black relative overflow-hidden">
                {/* Décoration Baobab en fond filigrane */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
                    <FaGlobeAfrica size={500} className="text-yellow-500" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <div className="gold-line w-16 sm:w-20 mx-auto mb-4 sm:mb-6" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic mb-3 sm:mb-4">
                            Le Concept <span className="text-yellow-500">Unique</span>
                        </h2>
                        <p className="text-gray-500 uppercase tracking-wider text-[9px] sm:text-[10px] font-medium">
                            Fusion de l'Excellence et des Racines
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
                        {pillars.map((pillar, i) => {
                            const Icon = pillar.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                    className="group p-6 sm:p-8 md:p-10 bg-gradient-to-br from-zinc-900/50 to-black/50 border border-white/10 hover:border-yellow-500/30 rounded-xl transition-all duration-500 text-center"
                                >
                                    <div className="text-yellow-500 text-3xl sm:text-4xl mb-5 sm:mb-6 md:mb-8 flex justify-center group-hover:scale-110 transition-transform">
                                        <Icon />
                                    </div>
                                    <h4 className="text-lg sm:text-xl font-serif text-white mb-2 sm:mb-3 uppercase tracking-tighter group-hover:text-yellow-500 transition-colors">
                                        {pillar.title}
                                    </h4>
                                    <div className="gold-line w-10 mx-auto mb-4 sm:mb-6 group-hover:w-full transition-all duration-700" />
                                    <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5. CTA : L'AVENTURE COMMENCE */}
            <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-white to-gray-50 text-black text-center">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-6 sm:mb-8 leading-tight px-2">
                        L'aventure <br /> <span className="text-yellow-600 not-italic font-bold">commence maintenant.</span>
                    </h3>
                    <p className="text-gray-600 text-base sm:text-lg mb-8 sm:mb-10 md:mb-12 max-w-xl mx-auto font-light leading-relaxed px-4">
                        Rejoignez NOZIAH Academy à Yaoundé et devenez l'ambassadeur de l'excellence africaine.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
                        <Link href="/contact">
                            <button className="group relative bg-black text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.3em] hover:bg-yellow-600 hover:text-black transition-all duration-500 w-full sm:w-auto">
                                Prendre contact
                                <FaArrowRight className="inline-block ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                        <Link href="/services">
                            <button className="border-2 border-black text-black px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.3em] hover:bg-black hover:text-white transition-all duration-500 w-full sm:w-auto">
                                Voir les formations
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}