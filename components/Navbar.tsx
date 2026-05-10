'use client'

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
    FaBars,
    FaTimes,
    FaEnvelope,
    FaArrowRight,
    FaInstagram,
    FaFacebook,
    FaChevronDown,
    FaPhone,
    FaUserTie,
    FaCalendarAlt,
    FaChartLine,
    FaGem,
    FaGlobeAfrica
} from 'react-icons/fa';
import { usePathname } from 'next/navigation';
import { SITE_CONTENT } from '@/data/site-content';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();
    const dropdownTimeout = useRef<NodeJS.Timeout | null>(null); // ← Correction ici
    const navRef = useRef<HTMLElement>(null);

    const { scrollY } = useScroll();
    const navBackground = useTransform(
        scrollY,
        [0, 50],
        ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.95)']
    );
    const navBlur = useTransform(scrollY, [0, 50], [0, 16]);

    // Liens complets basés sur ton arborescence de fichiers
    const links = [
        { name: "L'Agence", href: "/about", icon: FaGem },
        {
            name: "Services", href: "/services", icon: FaChartLine,
            dropdown: [
                { name: "Nos Formations", href: "/services" },
                { name: "Investir", href: "/investir" },
                { name: "Expertise", href: "/expertise" }
            ]
        },
        { name: "Talents", href: "/hotesses", icon: FaUserTie },
        { name: "Portfolio", href: "/evenements", icon: FaCalendarAlt },
        { name: "Blog", href: "/blog" },
        { name: "Recrutement", href: "/recrutement" }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        if (typeof document !== 'undefined') {
            document.body.style.overflow = '';
        }
    }, [pathname]);

    const handleDropdownEnter = (name: string) => {
        if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
        setActiveDropdown(name);
    };

    const handleDropdownLeave = () => {
        dropdownTimeout.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 200);
    };

    const dropdownVariants = {
        hidden: { opacity: 0, y: -10, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } }
    };

    return (
        <>
            <motion.nav
                ref={navRef}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 sm:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        style={{ backgroundColor: navBackground, backdropFilter: `blur(${navBlur}px)` }}
                        className={`relative flex items-center justify-between px-5 py-2.5 rounded-2xl border transition-all duration-500 ${scrolled ? 'border-yellow-500/20 shadow-2xl' : 'border-white/10'
                            }`}
                    >
                        {/* Logo Section */}
                        <Link href="/" className="relative z-10 flex items-center gap-3 group">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-yellow-500/20 group-hover:ring-yellow-500/50 transition-all">
                                <Image
                                    src="/logo.jpeg"
                                    alt="NOZIAH Academy"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-white font-serif text-xs tracking-[0.2em] uppercase">NOZIAH</span>
                                <span className="text-yellow-500 font-medium text-xs ml-1 italic">Academy</span>
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center gap-6">
                            {links.map((link) => {
                                const isActive = pathname === link.href;
                                const hasDropdown = 'dropdown' in link;

                                return (
                                    <div
                                        key={link.href}
                                        className="relative"
                                        onMouseEnter={() => hasDropdown && handleDropdownEnter(link.name)}
                                        onMouseLeave={handleDropdownLeave}
                                    >
                                        <Link
                                            href={link.href}
                                            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] uppercase tracking-[0.15em] font-bold transition-all ${isActive ? 'text-yellow-500' : 'text-white/70 hover:text-yellow-500'
                                                }`}
                                        >
                                            {link.name}
                                            {hasDropdown && <FaChevronDown className={`w-2 h-2 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                                        </Link>

                                        <AnimatePresence>
                                            {hasDropdown && activeDropdown === link.name && (
                                                <motion.div
                                                    variants={dropdownVariants}
                                                    initial="hidden"
                                                    animate="visible"
                                                    exit="exit"
                                                    className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-xl rounded-xl border border-yellow-500/20 shadow-2xl overflow-hidden"
                                                >
                                                    {link.dropdown?.map((item) => (
                                                        <Link
                                                            key={item.href}
                                                            href={item.href}
                                                            className="block px-5 py-3 text-[10px] uppercase tracking-widest text-white/70 hover:text-yellow-500 hover:bg-white/5 transition-all border-b border-white/5 last:border-0"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3">
                            <Link
                                href="/contact"
                                className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-yellow-500/20"
                            >
                                <FaEnvelope /> Collaborer
                            </Link>

                            <button
                                onClick={() => setIsOpen(true)}
                                className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white lg:hidden hover:text-yellow-500 transition-colors"
                            >
                                <FaBars size={20} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </motion.nav>

            {/* Mobile Menu Fullscreen */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[110] bg-black flex flex-col"
                    >
                        <div className="p-6 flex justify-between items-center border-b border-white/10">
                            <span className="text-yellow-500 font-serif tracking-widest uppercase">NOZIAH Academy</span>
                            <button onClick={() => setIsOpen(false)} className="text-white p-2"><FaTimes size={24} /></button>
                        </div>

                        <nav className="flex-1 flex flex-col justify-center px-10 gap-6">
                            {links.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-3xl font-serif text-white hover:text-yellow-500 flex justify-between items-center"
                                    >
                                        {link.name} <FaArrowRight size={16} className="text-yellow-500/30" />
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <div className="p-10 border-t border-white/10 bg-zinc-950">
                            <div className="flex gap-6 mb-8">
                                <a href={SITE_CONTENT.academy.socials.instagram} target="_blank" className="text-white hover:text-yellow-500"><FaInstagram size={24} /></a>
                                <a href={SITE_CONTENT.academy.socials.facebook} target="_blank" className="text-white hover:text-yellow-500"><FaFacebook size={24} /></a>
                                <a href={`tel:${SITE_CONTENT.academy.phones.cm}`} className="text-white hover:text-yellow-500"><FaPhone size={22} /></a>
                            </div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">Yaoundé • Abidjan • Paris</p>
                            <p className="text-[8px] text-yellow-500/40 uppercase tracking-[0.1em] mt-2">© 2025 NOZIAH ACADEMY - Au service de l'élégance</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}