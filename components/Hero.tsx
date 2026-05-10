'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
    FaPlay, FaPause, FaChevronLeft, FaChevronRight,
    FaArrowRight, FaGem, FaStar, FaCrown
} from 'react-icons/fa';

// 1. YOUR DATA (Must be outside the component)
const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1080",
        title: "L'Académie du Service",
        subtitle: "HAUT DE GAMME AFRICAIN",
        description: "Former ici, Réussir ici, Briller en Afrique",
        label: "YAOUNDÉ — PARIS",
        cta: "Découvrir",
        icon: FaCrown
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074",
        mobileImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1080",
        title: "L'Excellence",
        subtitle: "COMME SIGNATURE",
        description: "L'art de recevoir n'est pas un métier, c'est une élégance d'âme",
        label: "NOTRE PHILOSOPHIE",
        cta: "Notre histoire",
        icon: FaGem
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=1080",
        title: "Un Concept Unique",
        subtitle: "RIGUEUR & CHALEUR",
        description: "Le label continental de l'élégance africaine",
        label: "NOTRE APPROCHE",
        cta: "Explorer",
        icon: FaStar
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1080",
        title: "Formations d'Exception",
        subtitle: "CERTIFICATIONS INTERNATIONALES",
        description: "Des programmes reconnus par les plus grandes institutions",
        label: "PÉDAGOGIE",
        cta: "Voir les programmes",
        icon: FaCrown
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074",
        mobileImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1080",
        title: "Campus d'Exception",
        subtitle: "INFRASTRUCTURES MODERNES",
        description: "Un cadre d'apprentissage inspirant au cœur de l'Afrique",
        label: "NOS CAMPUS",
        cta: "Visite virtuelle",
        icon: FaGem
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1080",
        title: "Réseau d'Élite",
        subtitle: "COMMUNAUTÉ D'EXCELLENCE",
        description: "Rejoignez un réseau de leaders et d'innovateurs",
        label: "ALUMNI",
        cta: "Témoignages",
        icon: FaStar
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1080",
        title: "Innovation",
        subtitle: "TECHNOLOGIE & TRADITION",
        description: "L'avenir de l'éducation, ancré dans les valeurs africaines",
        label: "MÉTHODES",
        cta: "Découvrir",
        icon: FaCrown
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1080",
        title: "Partenaires Prestigieux",
        subtitle: "ALLIANCES STRATÉGIQUES",
        description: "Des collaborations avec les leaders mondiaux du luxe",
        label: "PARTENARIATS",
        cta: "Nos partenaires",
        icon: FaGem
    },
    {
        id: 9,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070",
        mobileImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1080",
        title: "Engagement Social",
        subtitle: "IMPACT POSITIF",
        description: "Former les talents qui transformeront l'Afrique de demain",
        label: "RSE",
        cta: "Nos actions",
        icon: FaStar
    },
    {
        id: 10,
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074",
        mobileImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1080",
        title: "Rejoignez l'Aventure",
        subtitle: "VOTRE AVENIR COMMENCE ICI",
        description: "Ensemble, réinventons l'excellence africaine",
        label: "CANDIDATURE",
        cta: "Postuler maintenant",
        icon: FaCrown
    }
];

const slideVariants = {
    initial: (direction: number) => ({
        opacity: 0,
        scale: 1.1,
        x: direction > 0 ? '15%' : '-15%'
    }),
    animate: {
        opacity: 1,
        scale: 1,
        x: 0,
        transition: {
            duration: 1.2,
            ease: "easeOut" as const  // ← Correction ici
        }
    },
    exit: (direction: number) => ({
        opacity: 0,
        scale: 0.95,
        x: direction > 0 ? '-15%' : '15%',
        transition: { duration: 0.8 }
    })
};

export default function Hero() {
    const [[page, direction], setPage] = useState([0, 0]);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isClient, setIsClient] = useState(false);
    const [progress, setProgress] = useState(0);
    const [mouse, setMouse] = useState({ x: 0, y: 0 });
    const [windowWidth, setWindowWidth] = useState(0);

    const currentSlide = Math.abs(page % slides.length);

    useEffect(() => {
        setIsClient(true);
        setWindowWidth(window.innerWidth);
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const duration = 7000;
        const interval = 100;
        const step = (interval / duration) * 100;

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    setPage(([prevPage]) => [prevPage + 1, 1]);
                    return 0;
                }
                return prev + step;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [isAutoPlaying, page]);

    const paginate = useCallback((newDirection: number) => {
        setPage(([prev]) => [prev + newDirection, newDirection]);
        setProgress(0);
    }, []);

    const goToSlide = (index: number) => {
        const dir = index > currentSlide ? 1 : -1;
        setPage([index, dir]);
        setProgress(0);
        setIsAutoPlaying(false);
    };

    if (!isClient) return <div className="h-screen w-full bg-black" />;

    const isMobile = windowWidth < 768;
    const CurrentIcon = slides[currentSlide].icon;

    return (
        <section
            className="relative h-[100svh] w-full overflow-hidden bg-black"
            onMouseMove={(e) => !isMobile && setMouse({ x: e.clientX, y: e.clientY })}
        >
            <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                    key={page}
                    custom={direction}
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute inset-0"
                >
                    <Image
                        src={isMobile ? slides[currentSlide].mobileImage : slides[currentSlide].image}
                        alt={slides[currentSlide].title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-30 flex h-full flex-col items-center justify-center px-6 text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={page}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-5xl"
                    >
                        <div className="mb-6 flex flex-col items-center gap-3">
                            <CurrentIcon className="text-amber-400 text-3xl md:text-5xl" />
                            <span className="text-[10px] tracking-[0.4em] text-amber-400 uppercase font-light">
                                {slides[currentSlide].label}
                            </span>
                        </div>

                        <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl text-white leading-[1.1]">
                            {slides[currentSlide].title} <br />
                            <span className="bg-gradient-to-r from-amber-200 via-amber-500 to-amber-200 bg-clip-text text-transparent italic font-light">
                                {slides[currentSlide].subtitle}
                            </span>
                        </h1>

                        <p className="mx-auto mt-8 max-w-2xl text-sm md:text-xl text-gray-300 font-light italic">
                            "{slides[currentSlide].description}"
                        </p>

                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/services" className="group flex items-center gap-3 bg-amber-500 px-8 py-4 rounded-full text-black font-bold uppercase text-[10px] tracking-widest hover:bg-amber-400 transition-all">
                                {slides[currentSlide].cta} <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/investir" className="px-8 py-4 border border-amber-500/50 rounded-full text-amber-400 font-bold uppercase text-[10px] tracking-widest hover:bg-amber-500 hover:text-black transition-all">
                                Investir
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 flex gap-2">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => goToSlide(idx)}
                        className={`h-1 transition-all duration-500 rounded-full ${currentSlide === idx ? 'w-8 bg-amber-500' : 'w-2 bg-white/30'
                            }`}
                    />
                ))}
            </div>

            {/* Play/Pause & Stats */}
            <div className="absolute bottom-8 left-6 md:left-12 z-40 flex items-center gap-6 bg-black/40 backdrop-blur-md p-3 rounded-full border border-white/10">
                <div className="flex items-center gap-4">
                    <button onClick={() => paginate(-1)} className="text-white hover:text-amber-400"><FaChevronLeft size={14} /></button>
                    <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="text-white hover:text-amber-400">
                        {isAutoPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
                    </button>
                    <button onClick={() => paginate(1)} className="text-white hover:text-amber-400"><FaChevronRight size={14} /></button>
                </div>
                <div className="hidden md:block h-px w-24 bg-white/20 relative">
                    <motion.div
                        className="absolute h-full bg-amber-500 left-0 top-0"
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear" }}
                    />
                </div>
                <span className="text-[10px] font-mono text-amber-400">
                    {String(currentSlide + 1).padStart(2, '0')} / {slides.length}
                </span>
            </div>
        </section>
    );
}