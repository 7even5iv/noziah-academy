// app/expertise/page.tsx
'use client';

import { motion } from 'framer-motion';
import {
    FaExclamationTriangle,
    FaLightbulb,
    FaCheckDouble,
    FaMapMarkerAlt,
    FaCalendarCheck,
    FaCrown,
    FaGlobeAfrica,
    FaStar,
    FaArrowRight
} from 'react-icons/fa';
import Link from 'next/link';
import Uniforms from '@/components/Uniforms';

// DONNÉES DU PLANNING
const planningSteps = [
    { week: "1 - 2", title: "Création Administrative", desc: "Enregistrement, compte pro, recherche du local idéal (Bastos, Golf ou Santa Barbara)." },
    { week: "3 - 4", title: "Identité & Aménagement", desc: "Décoration style Noziah (Sable/Or/Noir), installation du Baobab mural." },
    { week: "5", title: "Ingénierie Pédagogique", desc: "Finalisation des modules : Art du service, Protocole et tests de mise en situation." },
    { week: "6 - 11", title: "Recrutement & Inscriptions", desc: "Sélection des formateurs, partenariats hôtels et campagne d'inscriptions." },
    { week: "12", title: "Lancement Officiel", desc: "Cérémonie d'ouverture et démarrage de la 1ère session à Yaoundé." }
];

const sectors = ['Hôtels', 'Entreprises', 'Institutions', 'Aéroports', 'Événements', 'Résidences VIP'];
const concepts = [
    { t: "Rigueur Internationale", icon: FaStar, d: "Standards calqués sur le luxe parisien." },
    { t: "Chaleur Africaine", icon: FaGlobeAfrica, d: "L'hospitalité authentique du continent." },
    { t: "Savoir-être Luxe", icon: FaCrown, d: "Maîtrise absolue du protocole VIP." },
    { t: "Élégance Africaine", icon: FaCheckDouble, d: "Une identité valorisante et moderne." }
];

export default function Expertise() {
    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden">

            {/* 1. HEADER */}
            <section className="relative pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-20 text-center">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 sm:h-20 md:h-24 bg-yellow-500 opacity-30" />

                <div className="inline-block mb-4 sm:mb-6">
                    <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                    <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-light block">
                        Analyse du Marché & Solution
                    </span>
                    <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                </div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif italic mb-4 sm:mb-6 px-4"
                >
                    L'Urgence de <br /> <span className="text-gradient-gold not-italic">l'Excellence</span>
                </motion.h1>
            </section>

            {/* 2. PROBLÉMATIQUE */}
            <section className="pb-16 sm:pb-20 md:pb-24 lg:pb-32 px-4 sm:px-6 md:px-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Colonne gauche */}
                    <div className="space-y-8 sm:space-y-10 md:space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex gap-4 sm:gap-6"
                        >
                            <div className="p-3 rounded-full bg-yellow-500/10 h-fit">
                                <FaExclamationTriangle className="text-yellow-500 text-xl sm:text-2xl md:text-3xl" />
                            </div>
                            <div>
                                <h3 className="text-xl sm:text-2xl font-serif mb-2 sm:mb-3 uppercase tracking-tighter text-white">
                                    Un besoin non comblé
                                </h3>
                                <p className="text-gray-400 font-light leading-relaxed text-sm sm:text-base">
                                    L'Afrique centrale, et particulièrement Yaoundé, souffre d'un manque criant de personnel formé aux standards du luxe international. Les hôtels, ambassades et institutions recherchent désespérément cette rigueur.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex gap-4 sm:gap-6"
                        >
                            <div className="p-3 rounded-full bg-yellow-500/10 h-fit">
                                <FaLightbulb className="text-yellow-500 text-xl sm:text-2xl md:text-3xl" />
                            </div>
                            <div>
                                <h3 className="text-xl sm:text-2xl font-serif mb-2 sm:mb-3 uppercase tracking-tighter text-white">
                                    Zéro Académie Équivalente
                                </h3>
                                <p className="text-gray-400 font-light leading-relaxed text-sm sm:text-base">
                                    Les formations actuelles sont soit trop basiques, soit inaccessibles. NOZIAH comble ce vide avec un label continental de référence.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Colonne droite - Secteurs */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {sectors.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05, duration: 0.3 }}
                                viewport={{ once: true }}
                                className="bg-white/5 border border-white/10 p-4 sm:p-5 md:p-6 text-center hover:bg-yellow-500/10 hover:border-yellow-500/30 transition-all duration-300 rounded-lg group"
                            >
                                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500 font-bold group-hover:text-yellow-400 transition-colors">
                                    {item}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. LE CONCEPT UNIQUE */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-gray-50 text-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <div className="gold-line w-12 sm:w-16 mx-auto mb-3 sm:mb-4 bg-yellow-600" />
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif italic mb-3 sm:mb-4">
                            Un Concept <span className="text-yellow-600">Unique en Afrique</span>
                        </h2>
                        <p className="text-gray-500 uppercase tracking-wider text-[9px] sm:text-[10px] font-bold">
                            La fusion de deux mondes
                        </p>
                        <div className="gold-line w-12 sm:w-16 mx-auto mt-3 sm:mt-4 bg-yellow-600" />
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {concepts.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="text-center group p-6 rounded-xl hover:shadow-xl transition-all duration-500"
                                >
                                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-yellow-500/10 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-500">
                                        <Icon size={24} className="sm:w-6 sm:h-6" />
                                    </div>
                                    <h4 className="font-serif text-base sm:text-lg mb-2 uppercase tracking-tighter text-black group-hover:text-yellow-600 transition-colors">
                                        {item.t}
                                    </h4>
                                    <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">{item.d}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. UNIFORMES - Identité visuelle */}
            <Uniforms />

            {/* 5. PLANNING D'IMPLANTATION */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-20 bg-black">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-10 sm:mb-12 md:mb-16"
                    >
                        <div className="p-3 rounded-full bg-yellow-500/10">
                            <FaCalendarCheck className="text-yellow-500 text-2xl sm:text-3xl md:text-4xl" />
                        </div>
                        <div>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif italic">
                                Objectif : <span className="text-yellow-500">Ouverture en 12 semaines</span>
                            </h2>
                            <p className="text-gray-500 text-[9px] sm:text-[10px] uppercase tracking-wider mt-1 sm:mt-2">
                                Feuille de route Yaoundé
                            </p>
                        </div>
                    </motion.div>

                    <div className="space-y-6 sm:space-y-8 md:space-y-10 relative">
                        {/* Ligne verticale de liaison */}
                        <div className="absolute left-5 top-0 bottom-0 w-px bg-yellow-500/20 hidden md:block" />

                        {planningSteps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row gap-4 md:gap-6 relative z-10 group"
                            >
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black border border-yellow-500 rounded-full flex items-center justify-center shrink-0 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500">
                                    <span className="text-[9px] sm:text-[10px] font-bold text-yellow-500 group-hover:text-black">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>
                                <div className="bg-gradient-to-br from-zinc-900/50 to-black/50 border border-white/10 p-5 sm:p-6 md:p-8 w-full rounded-xl hover:border-yellow-500/30 transition-all duration-500">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3 sm:mb-4">
                                        <h4 className="text-lg sm:text-xl font-serif text-yellow-500 tracking-tight">
                                            {step.title}
                                        </h4>
                                        <span className="text-[8px] sm:text-[9px] text-gray-500 uppercase font-bold tracking-[0.2em]">
                                            Semaines {step.week}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. APPEL À L'ACTION */}
            <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 text-center border-t border-yellow-500/10 bg-gradient-to-b from-black to-[#0a0a0a]">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block p-4 rounded-full bg-yellow-500/10 mb-6 sm:mb-8">
                            <FaMapMarkerAlt className="text-yellow-500 text-2xl sm:text-3xl md:text-4xl animate-pulse" />
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-6 sm:mb-8 leading-tight px-4">
                            Faisons rayonner <br /> <span className="text-gradient-gold italic">le service africain.</span>
                        </h2>

                        <p className="text-gray-400 mb-8 sm:mb-10 md:mb-12 font-light italic text-sm sm:text-base px-4">
                            "Nous commençons à Abidjan et Yaoundé, mais notre vision est de transformer l'image du service dans toute l'Afrique."
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
                            <Link href="/contact">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.25em] hover:shadow-gold-lg transition-all duration-500 flex items-center justify-center gap-2 w-full sm:w-auto"
                                >
                                    Devenir Partenaire
                                    <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </Link>

                            <Link href="/services">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="border border-yellow-500/50 hover:border-yellow-500 text-yellow-500 px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.25em] hover:bg-yellow-500/10 transition-all duration-500 w-full sm:w-auto"
                                >
                                    Voir les Formations
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}