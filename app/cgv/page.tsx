// app/cgv/page.tsx
'use client'
import { motion } from 'framer-motion';
import { FaGem, FaHandshake, FaEuroSign, FaCalendarAlt, FaShieldAlt, FaFileInvoice, FaGavel, FaUndo } from 'react-icons/fa';

export default function CGVPage() {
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
            title: "1. Objet",
            icon: FaHandshake,
            content: [
                "Les présentes Conditions Générales de Vente régissent les relations contractuelles entre NOZIAH Academy et ses clients dans le cadre des prestations de services :",
                "• Accueil événementiel et hôtesses VIP",
                "• Organisation de galas et événements prestigieux",
                "• Mise à disposition d'ambassadeurs de marque",
                "• Services de conciergerie et protocole"
            ]
        },
        {
            title: "2. Devis et acceptation",
            icon: FaFileInvoice,
            content: [
                "Toute prestation fait l'objet d'un devis personnalisé, établi selon les besoins exprimés par le client.",
                "Le devis est valable 30 jours à compter de sa date d'émission.",
                "L'acceptation du devis entraîne l'adhésion pleine et entière aux présentes CGV.",
                "Un acompte de 30% à 50% est demandé à la signature pour valider la réservation."
            ]
        },
        {
            title: "3. Tarifs et facturation",
            icon: FaEuroSign,
            content: [
                "Nos tarifs sont exprimés en euros hors taxes. La TVA applicable est celle en vigueur.",
                "Les frais de déplacement et d'hébergement sont facturés en sus.",
                "La facture est émise à l'issue de la prestation ou selon échéancier prévu au devis.",
                "Les paiements sont à effectuer par virement bancaire dans un délai de 30 jours fin de mois."
            ]
        },
        {
            title: "4. Annulation et modification",
            icon: FaCalendarAlt,
            content: [
                "Toute annulation doit être notifiée par écrit :",
                "• Plus de 30 jours avant l'événement : remboursement intégral de l'acompte",
                "• Entre 15 et 30 jours : 50% de l'acompte conservé",
                "• Moins de 15 jours : l'intégralité de l'acompte est conservé",
                "Toute modification de dernière minute peut entraîner des frais supplémentaires."
            ]
        },
        {
            title: "5. Obligations des parties",
            icon: FaShieldAlt,
            content: [
                "NOZIAH Academy s'engage à :",
                "• Fournir les prestations conformément au devis signé",
                "• Assurer une sélection rigoureuse de ses talents",
                "• Garantir la discrétion et le professionnalisme",
                "",
                "Le client s'engage à :",
                "• Fournir toutes les informations nécessaires à la bonne exécution",
                "• Mettre à disposition les moyens d'accès et de sécurité requis",
                "• Respecter les délais de paiement"
            ]
        },
        {
            title: "6. Responsabilité et assurance",
            icon: FaGavel,
            content: [
                "NOZIAH Academy est couvert par une assurance responsabilité civile professionnelle.",
                "L'agence ne peut être tenue responsable des cas de force majeure (incendie, grève, catastrophe naturelle...).",
                "Le client est responsable des dommages causés par ses invités ou son personnel."
            ]
        },
        {
            title: "7. Droit de rétractation",
            icon: FaUndo,
            content: [
                "Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation ne s'applique pas aux prestations de services d'accueil événementiel exécutées avant la fin du délai de rétractation.",
                "Pour les prestations planifiées plus de 14 jours à l'avance, le client dispose d'un délai de 14 jours pour se rétracter."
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
                                CONDITIONS GÉNÉRALES
                            </span>
                            <div className="gold-line w-16 mx-auto mt-3"></div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
                            Conditions
                            <br />
                            <span className="text-gradient-gold italic">Générales de Vente</span>
                        </h1>

                        <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
                            Les présentes CGV régissent les relations contractuelles entre NOZIAH Academy et ses clients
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
                        <p className="text-gray-400 text-sm mt-2">Version 2.0 - Applicable à compter du 1er janvier 2024</p>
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

                    {/* Acceptation */}
                    <motion.div variants={fadeInUp} className="mt-12 p-8 bg-gradient-to-r from-yellow-500/5 to-transparent rounded-2xl border-l-2 border-yellow-500">
                        <h3 className="text-xl font-serif mb-4 text-yellow-500">Acceptation des CGV</h3>
                        <p className="text-gray-400">
                            La validation d'un devis ou la signature d'un contrat entraîne l'acceptation sans réserve des présentes
                            Conditions Générales de Vente. NOZIAH Academy se réserve le droit de modifier ses CGV à tout moment,
                            les conditions applicables étant celles en vigueur à la date de signature du devis.
                        </p>
                        <div className="mt-6 pt-4 border-t border-yellow-500/10">
                            <p className="text-gray-500 text-sm">
                                Pour toute question relative à nos CGV, contactez-nous à : <br />
                                <a href="mailto:legal@noziahacademy.com" className="text-yellow-500 hover:text-yellow-400 transition-colors">
                                    legal@noziahacademy.com
                                </a>
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}