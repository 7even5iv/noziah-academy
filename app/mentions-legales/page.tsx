// app/mentions-legales/page.tsx
'use client'
import { motion } from 'framer-motion';
import { FaGem, FaBuilding, FaEnvelope, FaPhone, FaGlobe, FaIdCard, FaFileAlt, FaShieldAlt } from 'react-icons/fa';
import Link from 'next/link';

export default function MentionsLegalesPage() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const
            }
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const sections = [
        {
            title: "1. Édition du site",
            icon: FaBuilding,
            content: [
                "Le site NOZIAH Academy est édité par :",
                "Raison sociale : NOZIAH Academy SAS",
                "Capital social : 50 000 €",
                "Siège social : 128 Avenue des Champs-Élysées, 75008 Paris",
                "RCS Paris : 123 456 789",
                "Numéro de TVA : FR 12 345 678 901",
                "Directeur de la publication : Alexandre Mercier"
            ]
        },
        {
            title: "2. Hébergement",
            icon: FaGlobe,
            content: [
                "Le site est hébergé par :",
                "Vercel Inc.",
                "340 S Lemon Ave #4133",
                "Walnut, CA 91789",
                "États-Unis",
                "Téléphone : +1 (559) 288-7060"
            ]
        },
        {
            title: "3. Propriété intellectuelle",
            icon: FaIdCard,
            content: [
                "L'ensemble des éléments composant le site (textes, images, logos, vidéos, etc.) sont la propriété exclusive de NOZIAH Academy ou de ses partenaires.",
                "Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site est interdite.",
                "Les marques NOZIAH Academy et ses logos sont des marques déposées."
            ]
        },
        {
            title: "4. Protection des données",
            icon: FaShieldAlt,
            content: [
                "Conformément à la loi Informatique et Libertés n°78-17 du 6 janvier 1978 modifiée et au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données vous concernant.",
                "Pour exercer ces droits, contactez : dpo@noziahacademy.com",
                "Notre politique de confidentialité détaille l'ensemble des traitements de données personnelles."
            ]
        },
        {
            title: "5. Responsabilité",
            icon: FaFileAlt,
            content: [
                "NOZIAH Academy s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site.",
                "L'agence ne pourra être tenue responsable des dommages directs ou indirects résultant de l'utilisation du site.",
                "Des liens hypertextes peuvent rediriger vers des sites externes dont NOZIAH Academy n'est pas responsable."
            ]
        }
    ];

    return (
        <main className="bg-gradient-to-b from-black via-black to-[#1a1a0a] min-h-screen overflow-hidden pt-32 pb-20">
            {/* Hero Section */}
            <section className="relative pt-12 pb-16 overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
                </div>

                <div className="container mx-auto px-6 md:px-20 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-block mb-6">
                            <div className="gold-line w-16 mx-auto mb-3"></div>
                            <span className="text-yellow-500/80 text-[11px] uppercase tracking-[0.3em] font-light flex items-center justify-center gap-2">
                                <FaGem className="text-yellow-500" />
                                INFORMATIONS LÉGALES
                            </span>
                            <div className="gold-line w-16 mx-auto mt-3"></div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
                            Mentions
                            <br />
                            <span className="text-gradient-gold italic">Légales</span>
                        </h1>

                        <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
                            Conformément aux dispositions des articles 6-III et 19 de la loi pour la Confiance dans l'Économie Numérique
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contenu */}
            <section className="container mx-auto px-6 md:px-20 pb-20">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto space-y-8"
                >
                    {/* Dernière mise à jour */}
                    <motion.div variants={fadeInUp} className="text-center mb-12">
                        <p className="text-gray-500 text-sm">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
                    </motion.div>

                    {sections.map((section, index) => {
                        const Icon = section.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className="bg-gradient-to-br from-gray-900/30 to-black/30 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/10 hover:border-yellow-500/30 transition-all duration-500"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-yellow-500/10 flex-shrink-0">
                                        <Icon className="text-yellow-500 text-xl" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-serif mb-4 text-white">{section.title}</h2>
                                        <div className="space-y-2">
                                            {section.content.map((paragraph, idx) => (
                                                <p key={idx} className="text-gray-400 leading-relaxed">
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}

                    {/* Contact */}
                    <motion.div variants={fadeInUp} className="mt-12 p-8 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-2xl border-l-2 border-yellow-500">
                        <p className="text-gray-300 text-center">
                            Pour toute question relative à ces mentions légales, veuillez nous contacter à <br />
                            <a href="mailto:legal@noziahacademy.com" className="text-yellow-500 hover:text-yellow-400 transition-colors">
                                legal@noziahacademy.com
                            </a>
                        </p>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}