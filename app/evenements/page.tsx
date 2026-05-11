// app/evenements/page.tsx
'use client'
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
    FaCalendarAlt, FaUsers, FaGlassCheers, FaGem, FaStar,
    FaArrowRight, FaAward, FaClock, FaMapMarkerAlt, FaUserTie,
    FaMusic, FaUtensils, FaCamera, FaCheckCircle
} from 'react-icons/fa';
import { MdEvent, MdLocationOn } from 'react-icons/md';
import { GiPartyPopper, GiChampagneCork } from 'react-icons/gi';
import Link from 'next/link';

export default function EvenementsPage() {
    const [filter, setFilter] = useState('all');
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const fadeInUp = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
    };

    const events = [
        {
            id: 1,
            title: "Gala de l'Émergence",
            category: "gala",
            type: "Dîner de Charité",
            description: "Une soirée orchestrée pour les hautes institutions et le corps diplomatique. Gestion complète du protocole et de l'accueil VIP.",
            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
            stats: [
                { icon: FaUsers, value: "400+", label: "VIP" },
                { icon: FaGlassCheers, value: "Prestige", label: "Service" },
                { icon: FaAward, value: "100%", label: "Protocole" }
            ],
            features: ["Accueil Diplomatique", "Hôtesses Bilingues", "Service à l'assiette"],
            year: "2024",
            location: "Hilton Hotel, Yaoundé"
        },
        {
            id: 2,
            title: "Fashion Week Africaine",
            category: "fashion",
            type: "Défilé Haute Couture",
            description: "Mise à disposition d'ambassadeurs et hôtesses pour un défilé exclusif valorisant l'identité et le textile africain.",
            image: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
            stats: [
                { icon: FaUsers, value: "600+", label: "Invités" },
                { icon: FaGem, value: "Luxe", label: "Standard" },
                { icon: FaStar, value: "Casting", label: "Elite" }
            ],
            features: ["Gestion Front-Row", "Casting sur-mesure", "Accompagnement VIP"],
            year: "2024",
            location: "Palais des Congrès, Yaoundé"
        },
        {
            id: 3,
            title: "Sommet Économique",
            category: "corporate",
            type: "Business Summit",
            description: "Coordination de l'accueil pour une conférence internationale avec traduction simultanée et conciergerie dédiée.",
            image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
            stats: [
                { icon: FaUsers, value: "1000+", label: "Délégués" },
                { icon: FaUserTie, value: "Bilingue", label: "Staff" },
                { icon: FaMapMarkerAlt, value: "Afrique", label: "Rayonnement" }
            ],
            features: ["Badging digital", "Interprétariat", "Logistique VIP"],
            year: "2024",
            location: "Bastos, Yaoundé"
        },
        {
            id: 4,
            title: "Mariage d'Exception",
            category: "wedding",
            type: "Cérémonie Royale",
            description: "Organisation d'un mariage de prestige mêlant tradition camerounaise et élégance internationale.",
            image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
            stats: [
                { icon: FaUsers, value: "500", label: "Invités" },
                { icon: GiChampagneCork, value: "Luxe", label: "Cave" },
                { icon: FaGlassCheers, value: "Elite", label: "Personnel" }
            ],
            features: ["Coordination complète", "Hôtesses en uniformes", "Service VIP"],
            year: "2023",
            location: "Santa Barbara, Yaoundé"
        }
    ];

    const categories = [
        { id: 'all', label: 'Tous', icon: MdEvent },
        { id: 'gala', label: 'Galas', icon: GiPartyPopper },
        { id: 'fashion', label: 'Mode', icon: FaGem },
        { id: 'corporate', label: 'Corporate', icon: FaUserTie },
        { id: 'wedding', label: 'Mariages', icon: FaGlassCheers }
    ];

    const filteredEvents = filter === 'all' ? events : events.filter(e => e.category === filter);

    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden">

            {/* 1. HERO SECTION */}
            <section className="relative pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-16 sm:pb-20 md:pb-24 overflow-hidden border-b border-yellow-500/10">
                {/* Effet de lumière */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl animate-pulse-slow" />
                </div>

                <div className="container mx-auto px-4 sm:px-6 md:px-20 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block mb-4 sm:mb-6 md:mb-8">
                            <div className="gold-line w-12 sm:w-16 md:w-20 mx-auto mb-2 sm:mb-3" />
                            <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-light block">
                                Portfolio d'Excellence
                            </span>
                            <div className="gold-line w-12 sm:w-16 md:w-20 mx-auto mt-2 sm:mt-3" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-4 sm:mb-6 md:mb-8 leading-tight px-2">
                            Réalisations <br />
                            <span className="text-gradient-gold italic font-light tracking-tighter">
                                D'Exception
                            </span>
                        </h1>

                        <p className="text-gray-400 text-base sm:text-lg md:text-xl font-light italic max-w-2xl mx-auto px-4">
                            "Former ici, Réussir ici, Briller en Afrique"
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 2. FILTRES */}
            <div className="py-8 sm:py-10 md:py-12 px-4 sm:px-6">
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-500 flex items-center gap-2 border ${filter === cat.id
                                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black border-yellow-500 shadow-gold'
                                        : 'bg-transparent border-white/10 text-gray-500 hover:border-yellow-500 hover:text-yellow-500'
                                    }`}
                            >
                                <Icon className="text-xs sm:text-sm" />
                                <span className="text-[8px] sm:text-[9px] md:text-[10px] uppercase font-bold tracking-wider">{cat.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 3. LISTE DES ÉVÉNEMENTS */}
            <section ref={sectionRef} className="container mx-auto px-4 sm:px-6 md:px-20 pb-20 sm:pb-24 md:pb-28 lg:pb-32">
                <div className="space-y-24 sm:space-y-28 md:space-y-32 lg:space-y-40">
                    {filteredEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, amount: 0.3 }}
                            className={`flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            {/* Visuel */}
                            <div className="w-full lg:w-3/5 group relative overflow-hidden rounded-xl shadow-2xl">
                                <div className="aspect-[16/9] overflow-hidden">
                                    <img
                                        src={event.image}
                                        className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                        alt={event.title}
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500" />
                                </div>
                                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-black/80 backdrop-blur-md px-3 sm:px-4 md:px-5 py-1 sm:py-1.5 md:py-2 rounded-lg border border-yellow-500/30">
                                    <span className="text-yellow-500 font-serif italic text-xs sm:text-sm">{event.year}</span>
                                </div>
                            </div>

                            {/* Contenu */}
                            <div className="w-full lg:w-2/5 space-y-5 sm:space-y-6 md:space-y-8">
                                <div>
                                    <span className="text-yellow-500 text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold">
                                        {event.type}
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mt-2 sm:mt-3 md:mt-4 mb-3 sm:mb-4 md:mb-6 leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                                        {event.title}
                                    </h2>
                                    <div className="flex items-center gap-2 text-gray-500 text-[10px] sm:text-xs mb-4 sm:mb-5 md:mb-8">
                                        <MdLocationOn className="text-yellow-500 text-xs sm:text-sm" />
                                        <span>{event.location}</span>
                                    </div>
                                    <p className="text-gray-400 font-light leading-relaxed text-sm sm:text-base">
                                        {event.description}
                                    </p>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 py-4 sm:py-5 md:py-6 border-y border-white/10">
                                    {event.stats.map((stat, idx) => {
                                        const StatIcon = stat.icon;
                                        return (
                                            <div key={idx} className="text-center">
                                                <div className="flex justify-center mb-1 sm:mb-2">
                                                    <StatIcon className="text-yellow-500 text-base sm:text-lg md:text-xl" />
                                                </div>
                                                <div className="text-white font-bold text-sm sm:text-base md:text-lg tracking-tighter">
                                                    {stat.value}
                                                </div>
                                                <div className="text-[7px] sm:text-[8px] md:text-[9px] text-gray-500 uppercase tracking-wider">
                                                    {stat.label}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Features */}
                                <div className="flex flex-wrap gap-2">
                                    {event.features.map((feature, idx) => (
                                        <span key={idx} className="text-[8px] sm:text-[9px] text-gray-400 bg-yellow-500/10 px-2 sm:px-3 py-1 rounded-full">
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                <motion.button
                                    whileHover={{ x: 8 }}
                                    className="flex items-center gap-2 sm:gap-3 md:gap-4 text-yellow-500 group/btn"
                                >
                                    <span className="text-[8px] sm:text-[9px] md:text-[10px] uppercase font-bold tracking-[0.25em]">
                                        Étude de cas
                                    </span>
                                    <FaArrowRight className="text-xs sm:text-sm group-hover/btn:translate-x-1 transition-transform" />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Message si aucun résultat */}
                {filteredEvents.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-base sm:text-lg">Aucun événement dans cette catégorie pour le moment.</p>
                    </div>
                )}
            </section>

            {/* 4. CTA FINAL */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 px-4 sm:px-6 bg-gradient-to-b from-white to-gray-50 text-black text-center">
                <div className="max-w-4xl mx-auto">
                    <div className="inline-block p-3 sm:p-4 rounded-full bg-yellow-500/10 mb-5 sm:mb-6 md:mb-8">
                        <FaGlassCheers className="text-yellow-500 text-3xl sm:text-4xl md:text-5xl animate-pulse" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif italic mb-4 sm:mb-5 md:mb-6 leading-tight px-2">
                        Prêt à créer <br />
                        <span className="text-black not-italic font-bold tracking-tighter uppercase">l'Inoubliable ?</span>
                    </h2>

                    <p className="text-gray-600 mb-6 sm:mb-8 md:mb-10 max-w-xl mx-auto font-light text-sm sm:text-base px-4">
                        Nous apportons la rigueur internationale et la chaleur africaine à vos événements les plus prestigieux.
                    </p>

                    <Link href="/contact">
                        <button className="group relative bg-black text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full uppercase text-[9px] sm:text-[10px] font-bold tracking-[0.3em] hover:bg-yellow-600 hover:text-black transition-all duration-500 shadow-xl flex items-center justify-center gap-2 mx-auto">
                            Demander un devis
                            <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </section>
        </main>
    );
}