// components/Timeline.tsx
'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    { sem: "1 - 2", title: "Création Administrative", details: "Enregistrement, compte pro, recherche local (Yaoundé : Golf / Bastos)." },
    { sem: "3 - 4", title: "Aménagement & Identité", details: "Décoration Sable/Or/Noir, Installation Baobab mural, Mobilier." },
    { sem: "5", title: "Création Pédagogique", details: "Modules Art du Service, Accueil, Protocole & Tests." },
    { sem: "6 - 11", title: "Recrutement & Inscriptions", details: "Sélection formateurs, Partenariats Hôtels, Entretiens candidats." },
    { sem: "12", title: "DÉMARRAGE OFFICIEL", details: "Cérémonie d'ouverture et 1ère session Noziah Academy." }
];

export default function Timeline() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut" as const  // ← Correction ici
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.4 }
        })
    };

    return (
        <section ref={sectionRef} className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-gray-50 text-black px-4 sm:px-6 overflow-hidden">
            <div className="max-w-4xl mx-auto">

                {/* En-tête de section */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center mb-10 sm:mb-12 md:mb-16"
                >
                    <div className="inline-block mb-4">
                        <div className="gold-line w-12 sm:w-16 mx-auto mb-2 bg-yellow-600" />
                        <span className="text-yellow-600 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-bold block">
                            Notre Planning
                        </span>
                        <div className="gold-line w-12 sm:w-16 mx-auto mt-2 bg-yellow-600" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic leading-tight">
                        Planning de Démarrage — <br />
                        <span className="text-yellow-600 not-italic">Abidjan / Yaoundé</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Ligne verticale centrale */}
                    <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-yellow-600/20 hidden sm:block" />

                    <div className="space-y-8 sm:space-y-10 md:space-y-12">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                variants={itemVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                className="relative flex flex-col sm:flex-row gap-4 sm:gap-6 group"
                            >
                                {/* Indicateur temporel */}
                                <div className="flex items-center gap-3 sm:block sm:w-28 shrink-0">
                                    <div className="relative z-10">
                                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full" />
                                        </div>
                                    </div>
                                    <div className="sm:text-right sm:mt-1">
                                        <div className="text-yellow-600 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                                            Semaines {step.sem}
                                        </div>
                                    </div>
                                </div>

                                {/* Ligne de connexion (visible sur desktop) */}
                                <div className="hidden sm:block absolute left-[27px] top-5 bottom-0 w-px bg-yellow-600/30 group-last:hidden" />

                                {/* Contenu */}
                                <div className="flex-1 pb-6 sm:pb-8">
                                    <div className="bg-white rounded-xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-yellow-600/30">
                                        <h4 className="text-base sm:text-lg md:text-xl font-serif uppercase tracking-wider text-gray-800 group-hover:text-yellow-600 transition-colors duration-300">
                                            {step.title}
                                        </h4>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-2 font-light leading-relaxed">
                                            {step.details}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Badge de conclusion */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="mt-12 sm:mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-yellow-600/10 rounded-full border border-yellow-600/20">
                        <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full animate-pulse" />
                        <span className="text-yellow-600 text-[9px] sm:text-[10px] uppercase tracking-wider font-medium">
                            Objectif : Lancement dans les 12 semaines
                        </span>
                        <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full animate-pulse" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}