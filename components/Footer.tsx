// components/Footer.tsx
'use client'

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import {
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaInstagram,
    FaFacebook,
    FaLinkedin,
    FaChevronRight,
    FaGlobeAfrica,
    FaArrowUp,
    FaShieldAlt,
    FaGavel,
    FaLock,
    FaGem,
    FaStar,
    FaChartLine,
    FaUserTie,
    FaPenNib,
    FaWhatsapp
} from 'react-icons/fa';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { SITE_CONTENT } from '@/data/site-content';

export default function Footer() {
    // Correction : utilisation de creationYear ou l'année courante par défaut
    const currentYear = SITE_CONTENT.academy.creationYear || new Date().getFullYear();
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const { scrollYProgress } = useScroll();
    const footerOpacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);
    const footerY = useTransform(scrollYProgress, [0.7, 0.85], [100, 0]);
    const footerScale = useTransform(scrollYProgress, [0.7, 0.85], [0.95, 1]);

    const navLinks = [
        { name: "L'Agence", href: "/about", icon: FaGem },
        { name: "Services", href: "/services", icon: FaChartLine },
        { name: "Talents", href: "/hotesses", icon: FaUserTie },
        { name: "Portfolio", href: "/evenements", icon: FaStar },
        { name: "Blog", href: "/blog", icon: FaPenNib }
    ];

    const supportLinks = [
        { name: "Investir", href: "/investir" },
        { name: "Recrutement", href: "/recrutement" },
        { name: "Mentions Légales", href: "/mentions-legales", icon: FaShieldAlt },
        { name: "CGV", href: "/cgv", icon: FaGavel },
        { name: "Confidentialité", href: "/confidentialite", icon: FaLock }
    ];

    const socialLinks = [
        { Icon: FaInstagram, href: SITE_CONTENT.academy.socials.instagram, label: "Instagram" },
        { Icon: FaFacebook, href: SITE_CONTENT.academy.socials.facebook, label: "Facebook" },
        { Icon: FaWhatsapp, href: "https://wa.me/237696270709", label: "WhatsApp" },
        { Icon: FaGlobeAfrica, href: "#", label: "Website" }
    ];

    return (
        <div className="relative bg-transparent pb-8">
            <div className="h-16 md:h-24" />

            <motion.footer
                style={{ opacity: footerOpacity, y: footerY, scale: footerScale }}
                className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8"
            >
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", damping: 25 }}
                    className="relative rounded-2xl md:rounded-3xl border border-yellow-500/20 bg-black/90 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/50 hover:shadow-yellow-500/5 transition-shadow duration-700"
                >
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-yellow-500/5 blur-[120px] rounded-full" />
                    </div>

                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-yellow-500/0"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                    </div>

                    <div className="relative z-10 px-6 sm:px-8 md:px-12 py-12 sm:py-16 md:py-20">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 md:gap-16 lg:gap-12">

                            {/* 1. BRANDING & VISION */}
                            <div className="space-y-5 sm:space-y-6">
                                <Link href="/" className="inline-block group">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-yellow-500/20 group-hover:ring-yellow-500/50 transition-all duration-500 shadow-lg">
                                            <Image
                                                src="/logo.jpeg"
                                                alt="NOZIAH ACADEMY"
                                                width={56}
                                                height={56}
                                                className="object-cover transition-all duration-300 group-hover:scale-105"
                                                priority
                                            />
                                        </div>
                                        <div>
                                            <h2 className="text-white font-serif text-sm tracking-[0.2em] uppercase">
                                                NOZIAH <span className="text-yellow-500 italic font-light">ACADEMY</span>
                                            </h2>
                                            <p className="text-yellow-500 text-[7px] uppercase tracking-[0.4em] font-bold">
                                                {SITE_CONTENT.academy.slogan}
                                            </p>
                                        </div>
                                    </div>
                                </Link>

                                <p className="text-gray-400 text-xs sm:text-sm font-light italic leading-relaxed max-w-xs border-l border-yellow-500/20 pl-4">
                                    "{SITE_CONTENT.academy.philosophy}"
                                </p>

                                <div className="flex gap-3 sm:gap-4 pt-2">
                                    {socialLinks.map((social, i) => {
                                        const Icon = social.Icon;
                                        return (
                                            <motion.a
                                                key={i}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ y: -3, scale: 1.1 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-500"
                                                aria-label={social.label}
                                            >
                                                <Icon size={13} />
                                            </motion.a>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 2. NAVIGATION */}
                            <div>
                                <h3 className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] mb-4 sm:mb-5 md:mb-6 text-yellow-500 font-bold">
                                    Explorer l'Academy
                                </h3>
                                <ul className="space-y-2.5 sm:space-y-3">
                                    {navLinks.map((link, i) => {
                                        const Icon = link.icon;
                                        return (
                                            <li key={i}>
                                                <Link
                                                    href={link.href}
                                                    className="flex items-center gap-2 sm:gap-3 text-gray-500 hover:text-yellow-500 transition-all duration-300 group text-[10px] sm:text-xs uppercase tracking-wider"
                                                >
                                                    {Icon && <Icon className="text-[9px] text-yellow-500/40 group-hover:text-yellow-500 transition-colors" />}
                                                    <FaChevronRight className="text-[6px] sm:text-[7px] text-yellow-500/30 group-hover:text-yellow-500 transition-transform group-hover:translate-x-1" />
                                                    {link.name}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* 3. OPPORTUNITÉS & LÉGAL */}
                            <div>
                                <h3 className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] mb-4 sm:mb-5 md:mb-6 text-yellow-500 font-bold">
                                    Opportunités & Légal
                                </h3>
                                <ul className="space-y-2.5 sm:space-y-3">
                                    {supportLinks.map((link, i) => {
                                        const Icon = link.icon;
                                        return (
                                            <li key={i}>
                                                <Link
                                                    href={link.href}
                                                    className="flex items-center gap-2 sm:gap-3 text-gray-500 hover:text-white transition-all duration-300 group text-[10px] sm:text-xs uppercase tracking-wider"
                                                >
                                                    {Icon && <Icon className="text-[9px] text-yellow-500/40 group-hover:text-yellow-500 transition-colors" />}
                                                    <FaChevronRight className="text-[6px] sm:text-[7px] text-yellow-500/30 group-hover:text-yellow-500 transition-transform group-hover:translate-x-1" />
                                                    {link.name}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* 4. CONTACT & SIÈGES */}
                            <div className="space-y-5 sm:space-y-6">
                                <div>
                                    <h3 className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] mb-3 sm:mb-4 text-yellow-500 font-bold">
                                        Nous contacter
                                    </h3>
                                    <div className="space-y-3 sm:space-y-4">
                                        <a
                                            href={`tel:${SITE_CONTENT.academy.phones.cm.replace(/\s/g, '')}`}
                                            className="flex items-center gap-3 sm:gap-4 text-gray-400 hover:text-yellow-500 transition-all duration-300 text-[11px] sm:text-xs group"
                                        >
                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors flex-shrink-0">
                                                <FaPhone className="text-yellow-500 text-[9px] sm:text-[10px]" />
                                            </div>
                                            <span className="font-light tracking-tighter">{SITE_CONTENT.academy.phones.cm}</span>
                                        </a>
                                        <a
                                            href={`tel:${SITE_CONTENT.academy.phones.ci.replace(/\s/g, '')}`}
                                            className="flex items-center gap-3 sm:gap-4 text-gray-400 hover:text-yellow-500 transition-all duration-300 text-[11px] sm:text-xs group"
                                        >
                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors flex-shrink-0">
                                                <FaPhone className="text-yellow-500 text-[9px] sm:text-[10px]" />
                                            </div>
                                            <span className="font-light tracking-tighter">{SITE_CONTENT.academy.phones.ci}</span>
                                        </a>
                                        <a
                                            href={`mailto:${SITE_CONTENT.academy.email}`}
                                            className="flex items-center gap-3 sm:gap-4 text-gray-400 hover:text-yellow-500 transition-all duration-300 text-[11px] sm:text-xs group"
                                        >
                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors flex-shrink-0">
                                                <FaEnvelope className="text-yellow-500 text-[9px] sm:text-[10px]" />
                                            </div>
                                            <span className="font-light truncate">{SITE_CONTENT.academy.email}</span>
                                        </a>
                                        <a
                                            href={"https://wa.me/237696270709"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 sm:gap-4 text-gray-400 hover:text-green-500 transition-all duration-300 text-[11px] sm:text-xs group"
                                        >
                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-green-500/10 transition-colors flex-shrink-0">
                                                <FaWhatsapp className="text-green-500 text-[9px] sm:text-[10px]" />
                                            </div>
                                            <span className="font-light tracking-tighter">WhatsApp Business</span>
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] mb-3 sm:mb-4 text-yellow-500 font-bold">
                                        Localisation
                                    </h3>
                                    <div className="flex items-start gap-3 sm:gap-4 text-gray-400 text-[11px] sm:text-xs group">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                            <FaMapMarkerAlt className="text-yellow-500 text-[9px] sm:text-[10px]" />
                                        </div>
                                        <span className="font-light leading-relaxed">
                                            {SITE_CONTENT.academy.address}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BOTTOM BAR */}
                        <div className="mt-12 sm:mt-16 md:mt-20 pt-6 sm:pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 border-t border-yellow-500/10">
                            <div className="text-center md:text-left">
                                <p className="text-[7px] sm:text-[8px] text-gray-600 uppercase tracking-[0.3em]">
                                    © {currentYear} {SITE_CONTENT.academy.name}.
                                </p>
                                <p className="text-[6px] sm:text-[7px] text-gray-700 uppercase tracking-[0.1em] mt-1">
                                    {SITE_CONTENT.academy.slogan}
                                </p>
                            </div>

                            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 text-[7px] sm:text-[8px] uppercase tracking-[0.3em] font-bold">
                                <span className="text-gray-600 hover:text-yellow-500 transition-colors cursor-default">Excellence</span>
                                <div className="w-0.5 h-0.5 bg-yellow-500/20 rounded-full" />
                                <span className="text-gray-600 hover:text-yellow-500 transition-colors cursor-default">Discrétion</span>
                                <div className="w-0.5 h-0.5 bg-yellow-500/20 rounded-full" />
                                <span className="text-gray-600 hover:text-yellow-500 transition-colors cursor-default">Savoir-faire</span>
                            </div>

                            <button
                                onClick={scrollToTop}
                                className="text-[7px] sm:text-[8px] uppercase tracking-wider text-gray-500 hover:text-yellow-500 transition-all duration-300 border-b border-gray-700 hover:border-yellow-500 pb-0.5"
                            >
                                Remonter
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.footer>

            {showScrollTop && (
                <motion.button
                    onClick={scrollToTop}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-yellow-500 text-black flex items-center justify-center shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 transition-all duration-300 hover:scale-110"
                    aria-label="Retour en haut"
                >
                    <FaArrowUp size={16} />
                </motion.button>
            )}
        </div>
    );
}