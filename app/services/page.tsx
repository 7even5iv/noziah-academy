// app/services/page.tsx
'use client';

import { motion } from 'framer-motion';
import { FaArrowRight, FaBriefcase, FaUserGraduate, FaCrown, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

const formations = [
    { n: "01", t: "L'art du service haut de gamme", d: "4 semaines", p: "180 000 FCFA", e: "275 €", icon: FaUserGraduate },
    { n: "02", t: "Élégance professionnelle & posture", d: "2 semaines", p: "130 000 FCFA", e: "198 €", icon: FaCrown },
    { n: "03", t: "Protocole & savoir-être institutionnel", d: "1 semaine", p: "150 000 FCFA", e: "229 €", icon: FaBriefcase },
    { n: "04", t: "Communication & présence", d: "1 semaine", p: "110 000 FCFA", e: "168 €", icon: FaArrowRight },
    { n: "05", t: "Parcours Ambassadeur Noziah", d: "6 semaines", p: "280 000 FCFA", e: "427 €", icon: FaCrown },
    { n: "06", t: "Personnel de Maison VIP", d: "6 semaines", p: "400 000 FCFA", e: "611 €", icon: FaUserGraduate },
];

const b2bItems = [
    '1 Jour : 250 000 FCFA',
    '2 Jours : 400 000 FCFA',
    '5 Jours : 900 000 – 1 200 000 FCFA'
];

export default function Services() {
    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden">

            {/* 1. HERO SECTION */}
            <section className="relative pt-32 sm:pt-40 md:pt-48 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-20 text-center overflow-hidden">
                {/* Décoration de fond */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl" />
                </div>

                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-yellow-500 uppercase tracking-[0.3em] text-[9px] sm:text-[10px] mb-3 sm:mb-4 block"
                >
                    Nos Solutions de Formation
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-tight mb-6 sm:mb-8 px-4"
                >
                    Forger <span className="text-gradient-gold italic">l'Excellence</span>
                </motion.h1>

                <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed italic tracking-wide text-sm sm:text-base px-4">
                    "Une approche africaine, chaleureuse, élégante et professionnelle pour répondre aux exigences du marché international."
                </p>
            </section>

            {/* 2. GRILLE DES FORMATIONS INDIVIDUELLES */}
            <section className="px-4 sm:px-6 md:px-20 pb-16 sm:pb-20 md:pb-24">
                <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                    {formations.map((f, i) => {
                        const Icon = f.icon;
                        return (
                            <motion.div
                                key={f.n}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-black/50 border border-white/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 hover:border-yellow-500/30 transition-all duration-500 hover:shadow-gold-lg"
                            >
                                <div className="flex justify-between items-start mb-8 sm:mb-10 md:mb-12">
                                    <span className="text-yellow-500 font-serif text-2xl sm:text-3xl opacity-30 group-hover:opacity-100 transition-opacity">
                                        {f.n}
                                    </span>
                                    <div className="p-2 rounded-full bg-yellow-500/10 group-hover:bg-yellow-500/20 transition-colors">
                                        <Icon className="text-yellow-500/50 group-hover:text-yellow-500 transition-colors text-xl sm:text-2xl" />
                                    </div>
                                </div>

                                <h3 className="text-xl sm:text-2xl font-serif mb-3 sm:mb-4 leading-tight text-white group-hover:text-yellow-500 transition-colors">
                                    {f.t}
                                </h3>

                                <div className="gold-line w-10 sm:w-12 mb-4 sm:mb-6 group-hover:w-full transition-all duration-700" />

                                <p className="text-gray-500 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] mb-8 sm:mb-10 md:mb-12">
                                    DURÉE : {f.d}
                                </p>

                                <div className="flex items-end justify-between mt-auto pt-5 sm:pt-6 border-t border-white/10">
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-bold tracking-tighter text-white">{f.p}</p>
                                        <p className="text-yellow-500 text-[9px] sm:text-[10px] italic mt-1">{f.e}</p>
                                    </div>
                                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-yellow-500/30 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500">
                                        <FaArrowRight className="text-xs sm:text-sm" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* 3. SECTION B2B / ENTREPRISES */}
            <section className="px-4 sm:px-6 md:px-20 py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-gray-50 text-black">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                        {/* Texte gauche */}
                        <div>
                            <span className="text-yellow-600 uppercase tracking-[0.25em] text-[9px] sm:text-[10px] font-bold mb-3 sm:mb-4 block">
                                Solutions Corporate
                            </span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 sm:mb-8">
                                Formation <span className="text-yellow-600 not-italic font-bold">Entreprises</span>
                            </h2>
                            <p className="text-gray-600 font-light leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
                                Hôtels, institutions, aéroports et événements à Yaoundé : élevez le niveau de vos équipes avec nos modules sur-mesure.
                            </p>
                            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                                {b2bItems.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm uppercase tracking-wider font-medium border-b border-gray-200 pb-3 sm:pb-4">
                                        <FaCheckCircle className="text-yellow-600 text-sm sm:text-base flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/contact"
                                className="inline-block bg-black text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 uppercase text-[9px] sm:text-[10px] font-bold tracking-[0.25em] hover:bg-yellow-600 hover:text-black transition-all duration-500 rounded-full"
                            >
                                Demander un Devis B2B
                            </Link>
                        </div>

                        {/* Image droite */}
                        <div className="relative mt-8 md:mt-0">
                            <img
                                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070"
                                className="w-full h-[350px] sm:h-[400px] md:h-[500px] object-cover rounded-xl shadow-2xl md:grayscale md:hover:grayscale-0 transition-all duration-700"
                                alt="Formation Corporate Noziah"
                            />
                            {/* Badge flottant */}
                            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-gradient-to-r from-yellow-500 to-yellow-600 p-5 sm:p-6 md:p-8 text-black shadow-xl hidden md:block animate-float rounded-xl">
                                <p className="text-2xl sm:text-3xl font-bold italic">100%</p>
                                <p className="text-[8px] sm:text-[9px] uppercase font-bold tracking-widest">Sur mesure</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. CTA FINAL */}
            <section className="px-4 sm:px-6 py-20 sm:py-24 md:py-28 lg:py-32 text-center bg-black">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-gradient-to-br from-zinc-900/50 to-black/50 border border-yellow-500/20 p-8 sm:p-12 md:p-16 lg:p-20 rounded-2xl sm:rounded-3xl relative overflow-hidden"
                >
                    {/* Décoration */}
                    <div className="absolute top-0 right-0 p-6 sm:p-8 opacity-5">
                        <FaBriefcase size={100} className="text-yellow-500" />
                    </div>
                    <div className="absolute bottom-0 left-0 p-6 sm:p-8 opacity-5">
                        <FaCrown size={80} className="text-yellow-500" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 sm:mb-8 leading-tight px-2">
                        Prêt à incarner <br /> <span className="text-gradient-gold italic">l'Excellence ?</span>
                    </h2>

                    <p className="text-gray-400 mb-8 sm:mb-10 md:mb-12 max-w-xl mx-auto font-light leading-relaxed text-sm sm:text-base px-4">
                        Que vous soyez un particulier ou une organisation, rejoignez la première promotion de la NOZIAH Academy à Yaoundé.
                    </p>

                    <Link
                        href="/contact"
                        className="inline-block bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-10 sm:px-12 md:px-14 py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.3em] hover:shadow-gold-lg transition-all duration-500"
                    >
                        Réserver ma place
                    </Link>
                </motion.div>
            </section>

        </main>
    );
}