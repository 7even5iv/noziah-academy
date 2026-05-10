// app/investir/page.tsx
'use client';

import { motion } from 'framer-motion';
import InvestmentCard from '@/components/InvestmentCard';
import Timeline from '@/components/Timeline';
import { FaFilePdf, FaHandshake, FaChartBar, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

export default function Investir() {
    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden">

            {/* 1. HERO VISIONNAIRE */}
            <section className="relative pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-10 sm:pb-12 px-4 sm:px-6 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl" />
                </div>

                <div className="inline-block mb-4 sm:mb-6">
                    <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                    <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-bold block">
                        Business Opportunity
                    </span>
                    <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                </div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif italic mb-4 sm:mb-6 px-4"
                >
                    Investir dans <br /> <span className="text-gradient-gold not-italic">l'Excellence</span>
                </motion.h1>

                <p className="text-gray-500 max-w-2xl mx-auto font-light italic text-sm sm:text-base px-4">
                    "Une opportunité unique de structurer le marché du luxe en Afrique Centrale."
                </p>
            </section>

            {/* 2. CARTES D'INVESTISSEMENT */}
            <section className="px-4 sm:px-6 md:px-20 pb-12 sm:pb-16">
                <div className="max-w-6xl mx-auto">
                    <InvestmentCard />
                </div>
            </section>

            {/* 3. ARGUMENTS DE RENTABILITÉ */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-zinc-950 to-black border-y border-yellow-500/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="p-6 sm:p-8 border border-white/10 rounded-xl bg-gradient-to-br from-zinc-900/50 to-black/50 hover:border-yellow-500/30 transition-all duration-500 group"
                    >
                        <div className="p-3 rounded-full bg-yellow-500/10 w-fit mb-4 sm:mb-6 group-hover:bg-yellow-500/20 transition-colors">
                            <FaChartBar className="text-yellow-500 text-xl sm:text-2xl" />
                        </div>
                        <h4 className="text-white font-serif text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-yellow-500 transition-colors">
                            Modèle Scalable
                        </h4>
                        <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                            Une structure légère avec des coûts fixes maîtrisés (Loyer, Salaires, Marketing) pour une marge nette maximale.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="p-6 sm:p-8 border border-white/10 rounded-xl bg-gradient-to-br from-zinc-900/50 to-black/50 hover:border-yellow-500/30 transition-all duration-500 group"
                    >
                        <div className="p-3 rounded-full bg-yellow-500/10 w-fit mb-4 sm:mb-6 group-hover:bg-yellow-500/20 transition-colors">
                            <FaHandshake className="text-yellow-500 text-xl sm:text-2xl" />
                        </div>
                        <h4 className="text-white font-serif text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-yellow-500 transition-colors">
                            Besoins Immédiats
                        </h4>
                        <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                            Forte demande des hôtels 5*, ambassades et organisateurs de sommets internationaux à Yaoundé.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="p-6 sm:p-8 border border-white/10 rounded-xl bg-gradient-to-br from-zinc-900/50 to-black/50 hover:border-yellow-500/30 transition-all duration-500 group"
                    >
                        <div className="p-3 rounded-full bg-yellow-500/10 w-fit mb-4 sm:mb-6 group-hover:bg-yellow-500/20 transition-colors">
                            <FaFilePdf className="text-yellow-500 text-xl sm:text-2xl" />
                        </div>
                        <h4 className="text-white font-serif text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-yellow-500 transition-colors">
                            Marge par Session
                        </h4>
                        <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                            Potentiel de <span className="text-yellow-500 font-bold">4,7M à 6,1M FCFA</span> de bénéfice net par session de formation.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 4. PLANNING D'IMPLANTATION */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 bg-black">
                <div className="text-center mb-12 sm:mb-16 md:mb-20">
                    <div className="gold-line w-12 sm:w-16 mx-auto mb-3 sm:mb-4" />
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white">
                        Roadmap <span className="text-yellow-500">Opérationnelle</span>
                    </h2>
                    <p className="text-gray-500 mt-3 sm:mt-4 uppercase tracking-wider text-[8px] sm:text-[9px] md:text-[10px]">
                        Déploiement en 12 semaines
                    </p>
                    <div className="gold-line w-12 sm:w-16 mx-auto mt-3 sm:mt-4" />
                </div>
                <Timeline />
            </section>

            {/* 5. CTA DOSSIER COMPLET */}
            <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 text-center bg-gradient-to-b from-white to-gray-50 text-black">
                <div className="max-w-3xl mx-auto">
                    <div className="inline-block p-3 sm:p-4 rounded-full bg-yellow-500/10 mb-5 sm:mb-6">
                        <FaFilePdf className="text-yellow-600 text-2xl sm:text-3xl" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4 sm:mb-6 leading-tight px-2">
                        Prêt à transformer <br /> <span className="font-bold uppercase tracking-tighter text-yellow-600">le paysage africain ?</span>
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
                        <button className="group relative bg-black text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-[0.25em] hover:bg-yellow-600 hover:text-black transition-all duration-500 shadow-xl flex items-center justify-center gap-2">
                            <FaFilePdf className="w-3 h-3 sm:w-4 sm:h-4" />
                            Obtenir le Business Plan
                        </button>

                        <Link href="/contact">
                            <button className="border-2 border-black text-black px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-[0.25em] hover:bg-black hover:text-white transition-all duration-500">
                                Contacter Nelly Nguelet
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}