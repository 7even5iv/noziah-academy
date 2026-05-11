// app/hotesses/page.tsx
'use client'
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
    FaStar,
    FaUserTie,
    FaLanguage,
    FaShieldAlt,
    FaArrowRight,
    FaCheckCircle,
    FaRegGem,
    FaGraduationCap,
    FaGlobe,
    FaHandshake,
    FaSearch
} from 'react-icons/fa';
import { MdVerified, MdPeople, MdEventAvailable } from 'react-icons/md';
import { GiDiploma } from 'react-icons/gi';
import Link from 'next/link';

// IMPORTATION DU COMPOSANT UNIFORMS
import Uniforms from '@/components/Uniforms';

const talents = [
    {
        id: 1,
        name: "Alexandra Laurent",
        category: "Accueil VIP",
        image: "https://images.unsplash.com/photo-1594744803329-a584af1ca518?q=80&w=1000",
        languages: ["Français", "Anglais", "Russe"],
        experience: "8 ans",
        rating: 4.9,
        skills: ["Protocole", "Relationnel", "Discrétion"]
    },
    {
        id: 2,
        name: "Sébastien Moreau",
        category: "Protocole",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000",
        languages: ["Français", "Anglais", "Espagnol"],
        experience: "12 ans",
        rating: 5.0,
        skills: ["Cérémonial", "Diplomatie", "Coordination"]
    },
    {
        id: 3,
        name: "Clara Dubois",
        category: "Interprétariat",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000",
        languages: ["Français", "Anglais", "Allemand", "Italien"],
        experience: "6 ans",
        rating: 4.8,
        skills: ["Traduction", "Conférences", "Négociation"]
    },
    {
        id: 4,
        name: "Thomas Bernard",
        category: "Ambassadeur",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000",
        languages: ["Français", "Anglais", "Chinois"],
        experience: "10 ans",
        rating: 4.9,
        skills: ["Luxury retail", "Brand image", "Events"]
    },
    {
        id: 5,
        name: "Sophie Martinez",
        category: "Chef de Projet",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000",
        languages: ["Français", "Anglais", "Portugais"],
        experience: "7 ans",
        rating: 4.7,
        skills: ["Management", "Logistique", "Coordination"]
    },
    {
        id: 6,
        name: "Nicolas Rousseau",
        category: "Conciergerie",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000",
        languages: ["Français", "Anglais", "Arabe"],
        experience: "9 ans",
        rating: 4.9,
        skills: ["Service client", "Disponibilité", "Réseau"]
    }
];

const categories = [
    { id: 'all', label: 'Tous', icon: MdPeople },
    { id: 'Accueil VIP', label: 'Accueil VIP', icon: FaUserTie },
    { id: 'Protocole', label: 'Protocole', icon: FaShieldAlt },
    { id: 'Interprétariat', label: 'Interprétariat', icon: FaLanguage },
    { id: 'Ambassadeur', label: 'Ambassadeur', icon: FaRegGem },
    { id: 'Chef de Projet', label: 'Chef de Projet', icon: MdEventAvailable },
    { id: 'Conciergerie', label: 'Conciergerie', icon: FaHandshake }
];

export default function HotessesPage() {
    const [filter, setFilter] = useState('all');
    const [selectedTalent, setSelectedTalent] = useState<any>(null);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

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

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
                duration: 0.6, 
                ease: "easeOut" as const
            } 
        }
    };

    const filteredTalents = filter === 'all' ? talents : talents.filter(talent => talent.category === filter);

    const stats = [
        { value: "150+", label: "Talents formés", icon: FaGraduationCap },
        { value: "15+", label: "Langues parlées", icon: FaGlobe },
        { value: "98%", label: "Satisfaction", icon: FaStar },
        { value: "24/7", label: "Disponibilité", icon: MdEventAvailable }
    ];

    const processSteps = [
        { step: "01", title: "Recrutement", desc: "Casting rigoureux et sélection multicritère", icon: FaSearch },
        { step: "02", title: "Formation", desc: "Formation aux codes du luxe et au protocole", icon: GiDiploma },
        { step: "03", title: "Certification", desc: "Validation par notre comité d'excellence", icon: FaCheckCircle }
    ];

    return (
        <main className="bg-gradient-to-b from-black via-black to-[#0a0a0a] min-h-screen overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-16 sm:pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl animate-pulse-slow" />
                </div>

                <div className="container mx-auto px-4 sm:px-6 md:px-20 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-block mb-4 sm:mb-6">
                            <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                            <span className="text-yellow-500/80 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-light flex items-center justify-center gap-2">
                                <FaStar className="text-yellow-500 text-xs" />
                                NOS AMBASSADEURS
                            </span>
                            <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-4 sm:mb-6 leading-tight px-2">
                            Nos
                            <br />
                            <span className="text-gradient-gold italic">Talents</span>
                        </h1>

                        <p className="text-gray-400 text-sm sm:text-base md:text-lg font-light max-w-2xl mx-auto px-4">
                            L'excellence au service de votre image - Des professionnels d'exception pour sublimer vos événements
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filtres */}
            <div className="container mx-auto px-4 sm:px-6 md:px-20 mb-10 sm:mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex flex-wrap justify-center gap-2 sm:gap-3"
                >
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className={`px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs ${filter === cat.id
                                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-gold'
                                        : 'bg-transparent border border-yellow-500/30 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'
                                    }`}
                            >
                                <Icon className="text-[10px] sm:text-xs" />
                                <span className="uppercase tracking-wider">{cat.label}</span>
                            </button>
                        );
                    })}
                </motion.div>
            </div>

            {/* SECTION DES UNIFORMES */}
            <Uniforms />

            {/* Grille des talents */}
            <section ref={sectionRef} className="container mx-auto px-4 sm:px-6 md:px-20 pb-16 sm:pb-20 pt-8 sm:pt-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {filteredTalents.map((talent) => (
                        <motion.div
                            key={talent.id}
                            variants={cardVariants}
                            whileHover={{ y: -8 }}
                            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900/50 to-black/50 border border-yellow-500/10 hover:border-yellow-500/30 transition-all duration-500"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden">
                                <img
                                    src={talent.image}
                                    alt={talent.name}
                                   className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-black/80 backdrop-blur-sm px-2 sm:px-3 py-0.5 sm:py-1 rounded-full flex items-center gap-1 z-10">
                                    <FaStar className="text-yellow-500 text-[8px] sm:text-xs" />
                                    <span className="text-yellow-500 text-[10px] sm:text-sm font-medium">{talent.rating}</span>
                                </div>

                                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-yellow-500/90 backdrop-blur-sm px-2 sm:px-3 py-0.5 sm:py-1 rounded-full z-10">
                                    <span className="text-black text-[8px] sm:text-[10px] uppercase tracking-wider font-medium">{talent.category}</span>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 z-10">
                                    <h3 className="text-white text-lg sm:text-xl md:text-2xl font-serif mb-1 sm:mb-2 group-hover:text-yellow-500 transition-colors duration-300">
                                        {talent.name}
                                    </h3>
                                    <div className="space-y-2 sm:space-y-3 mt-3 sm:mt-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                            {talent.languages.map((lang, idx) => (
                                                <span key={idx} className="text-[9px] sm:text-xs text-gray-300 bg-white/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">{lang}</span>
                                            ))}
                                        </div>
                                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                            {talent.skills.map((skill, idx) => (
                                                <span key={idx} className="text-[9px] sm:text-xs text-yellow-500 bg-yellow-500/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">{skill}</span>
                                            ))}
                                        </div>
                                        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm text-gray-400">
                                            <FaGraduationCap className="text-yellow-500 text-[10px] sm:text-sm" />
                                            <span>{talent.experience} d'expérience</span>
                                        </div>
                                        <motion.button
                                            whileHover={{ x: 5 }}
                                            className="flex items-center gap-1.5 sm:gap-2 text-yellow-500 mt-2 sm:mt-3"
                                            onClick={() => setSelectedTalent(talent)}
                                        >
                                            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider">Profil complet</span>
                                            <FaArrowRight className="text-[8px] sm:text-xs" />
                                        </motion.button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {filteredTalents.length === 0 && (
                    <div className="text-center py-16 sm:py-20">
                        <p className="text-gray-400 text-sm sm:text-base">Aucun talent dans cette catégorie pour le moment.</p>
                    </div>
                )}
            </section>

            {/* Section statistiques */}
            <section className="relative py-16 sm:py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 via-transparent to-yellow-500/5"></div>
                <div className="container mx-auto px-4 sm:px-6 md:px-20">
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
                    >
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="text-center p-4 sm:p-6 group"
                                >
                                    <div className="flex justify-center mb-3 sm:mb-4">
                                        <div className="p-2 sm:p-3 rounded-full bg-yellow-500/10 group-hover:bg-yellow-500/20 transition-colors duration-300">
                                            <Icon className="text-2xl sm:text-3xl text-yellow-500" />
                                        </div>
                                    </div>
                                    <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-gradient-gold mb-1 sm:mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-white text-xs sm:text-sm font-medium">{stat.label}</div>
                                    <div className="w-8 sm:w-10 h-px bg-yellow-500/50 mx-auto mt-3 sm:mt-4 group-hover:w-12 sm:group-hover:w-16 transition-all duration-300"></div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* Section processus */}
            <section className="container mx-auto px-4 sm:px-6 md:px-20 py-16 sm:py-20">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center mb-10 sm:mb-12"
                >
                    <div className="gold-line w-12 sm:w-16 mx-auto mb-3 sm:mb-4"></div>
                    <span className="text-yellow-500 uppercase tracking-[0.25em] text-[8px] sm:text-[9px] md:text-[10px] font-light flex items-center justify-center gap-2">
                        <MdVerified className="text-yellow-500" /> NOTRE PROCESSUS
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif mt-3 sm:mt-4 text-white">
                        Une sélection <span className="text-gradient-gold">rigoureuse</span>
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-10">
                    {processSteps.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="text-center p-5 sm:p-6 rounded-xl bg-gradient-to-b from-gray-900/30 to-black/30 border border-yellow-500/10 hover:border-yellow-500/30 transition-all duration-500"
                            >
                                <div className="text-4xl sm:text-5xl font-serif text-yellow-500/30 mb-3 sm:mb-4">{item.step}</div>
                                <div className="flex justify-center mb-3 sm:mb-4">
                                    <div className="p-2 sm:p-3 rounded-full bg-yellow-500/10">
                                        <Icon className="text-xl sm:text-2xl text-yellow-500" />
                                    </div>
                                </div>
                                <h4 className="text-lg sm:text-xl font-serif mb-2 text-white">{item.title}</h4>
                                <p className="text-gray-500 text-xs sm:text-sm">{item.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Section CTA */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative py-16 sm:py-20 mb-12 sm:mb-16 mx-4 sm:mx-6 md:mx-20 rounded-2xl overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-transparent to-yellow-500/10"></div>
                <div className="absolute inset-0 bg-gradient-radial from-yellow-500/5 via-transparent to-transparent"></div>

                <div className="relative z-10 text-center px-4 sm:px-6 py-8 sm:py-12">
                    <FaUserTie className="text-4xl sm:text-5xl text-yellow-500 mx-auto mb-4 sm:mb-6" />
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-3 sm:mb-4 text-white">
                        Vous souhaitez <span className="text-gradient-gold">rejoindre nos équipes</span> ?
                    </h3>
                    <p className="text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base px-4">
                        Envoyez-nous votre candidature et intégrez le cercle prestigieux de nos ambassadeurs d'exception.
                    </p>
                    <Link href="/recrutement">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium hover:shadow-gold-lg transition-all duration-300 inline-flex items-center gap-2 text-sm sm:text-base"
                        >
                            <FaHandshake /> Postuler maintenant
                        </motion.button>
                    </Link>
                </div>
            </motion.section>

            {/* Modal */}
            {selectedTalent && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedTalent(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-yellow-500/30 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden mx-auto sm:mx-0">
                                <img src={selectedTalent.image} alt={selectedTalent.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="text-center sm:text-left">
                                <h3 className="text-xl sm:text-2xl font-serif text-white mb-1 sm:mb-2">{selectedTalent.name}</h3>
                                <span className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-wider">{selectedTalent.category}</span>
                                <div className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
                                    <p className="text-gray-400 text-xs sm:text-sm">
                                        <strong className="text-yellow-500">Expérience :</strong> {selectedTalent.experience}
                                    </p>
                                    <p className="text-gray-400 text-xs sm:text-sm">
                                        <strong className="text-yellow-500">Langues :</strong> {selectedTalent.languages.join(", ")}
                                    </p>
                                    <p className="text-gray-400 text-xs sm:text-sm">
                                        <strong className="text-yellow-500">Compétences :</strong> {selectedTalent.skills.join(", ")}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 sm:mt-8 flex justify-end">
                            <button
                                onClick={() => setSelectedTalent(null)}
                                className="px-5 sm:px-6 py-2 bg-yellow-500 text-black rounded-full font-medium text-sm hover:bg-white transition-colors"
                            >
                                Fermer
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </main>
    );
}