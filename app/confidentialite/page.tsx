// app/confidentialite/page.tsx
'use client'
import { motion } from 'framer-motion';
import {
    FaGem,
    FaShieldAlt,
    FaCookieBite,
    FaUserSecret,
    FaDatabase,
    FaEnvelope,
    FaTrashAlt,
    FaCheckCircle,
    FaClock
} from 'react-icons/fa';

export default function ConfidentialitePage() {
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
            title: "1. Collecte des données",
            icon: FaDatabase,
            content: [
                "Nous collectons les données que vous nous fournissez directement via nos formulaires de contact, de recrutement ou de demande de devis.",
                "Les données collectées incluent : nom, prénom, email, téléphone, ville, taille, langues parlées, CV et portfolio.",
                "Nous utilisons également des cookies pour améliorer votre expérience de navigation."
            ]
        },
        {
            title: "2. Utilisation des données",
            icon: FaUserSecret,
            content: [
                "Vos données sont utilisées pour :",
                "• Répondre à vos demandes de contact et devis",
                "• Traiter vos candidatures au recrutement",
                "• Vous envoyer notre newsletter (avec votre consentement)",
                "• Améliorer nos services et votre expérience utilisateur"
            ]
        },
        {
            title: "3. Durée de conservation",
            icon: FaClock,
            content: [
                "Les données sont conservées pendant la durée nécessaire à la réalisation des finalités pour lesquelles elles ont été collectées :",
                "• Données de contact : 3 ans après le dernier contact",
                "• Données de recrutement : 2 ans",
                "• Données de navigation (cookies) : 13 mois maximum"
            ]
        },
        {
            title: "4. Vos droits",
            icon: FaCheckCircle,
            content: [
                "Conformément au RGPD, vous disposez des droits suivants :",
                "• Droit d'accès à vos données",
                "• Droit de rectification",
                "• Droit à l'effacement (droit à l'oubli)",
                "• Droit à la limitation du traitement",
                "• Droit à la portabilité des données",
                "• Droit d'opposition"
            ]
        },
        {
            title: "5. Cookies",
            icon: FaCookieBite,
            content: [
                "Notre site utilise des cookies essentiels au bon fonctionnement et des cookies analytiques pour mesurer l'audience.",
                "Vous pouvez paramétrer vos préférences cookies via notre bannière de consentement.",
                "Les cookies tiers (Google Analytics, etc.) sont soumis à leurs propres politiques de confidentialité."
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
                                <FaShieldAlt className="text-yellow-500" />
                                PROTECTION DES DONNÉES
                            </span>
                            <div className="gold-line w-16 mx-auto mt-3"></div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
                            Politique de
                            <br />
                            <span className="text-gradient-gold italic">Confidentialité</span>
                        </h1>

                        <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
                            Nous accordons une importance capitale à la protection de vos données personnelles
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
                    <motion.div variants={fadeInUp} className="text-center mb-12">
                        <p className="text-gray-500 text-sm">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
                        <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                            <p className="text-gray-300 text-sm">
                                <span className="text-yellow-500 font-bold">Responsable traitement :</span> NOZIAH Academy
                                <br />
                                <span className="text-yellow-500 font-bold">DPO :</span> dpo@noziahacademy.com
                            </p>
                        </div>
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

                    {/* Formulaire de contact RGPD */}
                    <motion.div variants={fadeInUp} className="mt-12 p-8 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-2xl border-l-2 border-yellow-500">
                        <h3 className="text-xl font-serif mb-4 text-yellow-500">Exercer vos droits</h3>
                        <p className="text-gray-400 mb-4">
                            Pour exercer vos droits d'accès, de rectification ou d'opposition, contactez notre DPO :
                        </p>
                        <a
                            href="mailto:dpo@noziahacademy.com"
                            className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors"
                        >
                            <FaEnvelope />
                            dpo@noziahacademy.com
                        </a>
                        <p className="text-gray-500 text-sm mt-4">
                            Vous avez également le droit d'introduire une réclamation auprès de la CNIL.
                        </p>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}