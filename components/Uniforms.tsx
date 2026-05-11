'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaExpandAlt, FaTimes, FaPlus } from 'react-icons/fa';

const UNIFORMS = [
    {
        id: 1,
        title: "L'Éclat Féminin",
        subtitle: "ÉLÉGANCE PATRIMONIALE",
        desc: "Une pièce maîtresse alliant la rigueur du tailleur parisien à la noblesse des textures africaines. Chaque broderie raconte une histoire de prestige.",
        img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1887",
        features: ["Soie sauvage", "Fil d'or 18k", "Coupe Signature"]
    },
    {
        id: 2,
        title: "L'Allure Masculine",
        subtitle: "PRESTANCE CONTEMPORAINE",
        desc: "Un costume structuré qui impose le respect. La silhouette est affûtée, les détails sont millimétrés pour une autorité naturelle.",
        img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071",
        features: ["Laine froide", "Doublure satin", "Boutons gravés"]
    }
];

export default function Uniforms() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [selected, setSelected] = useState<typeof UNIFORMS[0] | null>(null);

    return (
        <section className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="relative z-10 mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center"
                    >
                        <span className="text-amber-500 font-medium tracking-[0.5em] text-[10px] uppercase mb-4">
                            Haute Culture & Service
                        </span>
                        <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">
                            L'Art de <span className="italic text-amber-400">se Présenter</span>
                        </h2>
                        <div className="h-px w-24 bg-amber-500/40 mb-6" />
                        <p className="max-w-xl text-gray-400 font-light leading-relaxed italic">
                            "Le vêtement est la première parole du service. Chez NOZIAH, nous ne portons pas un uniforme, nous portons une distinction."
                        </p>
                    </motion.div>
                </div>

                {/* Uniforms Grid */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {UNIFORMS.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="group relative"
                        >
                            {/* Card Image */}
                            <div
                                className="relative aspect-[4/5] rounded-sm overflow-hidden cursor-none"
                                onClick={() => setSelected(item)}
                            >
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-all duration-[1.5s] ease-out group-hover:scale-110 md:grayscale md:group-hover:grayscale-0"
                                />

                                {/* Overlay Graduel */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 opacity-80 group-hover:opacity-40 transition-opacity duration-700" />

                                {/* Custom Cursor Follower (Mobile hidden) */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="bg-amber-500 text-black w-16 h-16 rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                                        <FaPlus />
                                    </div>
                                </div>
                            </div>

                            {/* Content Under Image */}
                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-amber-500 text-xs font-bold tracking-tighter">0{idx + 1}</span>
                                    <h3 className="text-2xl font-serif text-white group-hover:text-amber-400 transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-gray-500 text-sm font-light leading-relaxed max-w-md">
                                    {item.desc}
                                </p>

                                <div className="flex gap-3 pt-2">
                                    {item.features.map(f => (
                                        <span key={f} className="text-[9px] uppercase tracking-widest border border-white/10 px-3 py-1 text-gray-400 group-hover:border-amber-500/30 transition-colors">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal de Prestige */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/fb backdrop-blur-2xl flex items-center justify-center p-4"
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0a0a0a] border border-amber-500/20 max-w-5xl w-full grid md:grid-cols-2 rounded-sm overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative h-[50vh] md:h-[80vh]">
                                <Image src={selected.img} alt={selected.title} fill className="object-cover" />
                            </div>

                            <div className="p-8 md:p-12 flex flex-col justify-center bg-black relative">
                                <button
                                    onClick={() => setSelected(null)}
                                    className="absolute top-6 right-6 text-white/50 hover:text-amber-500 transition-colors"
                                >
                                    <FaTimes size={24} />
                                </button>

                                <span className="text-amber-500 text-[10px] tracking-[0.4em] mb-4">{selected.subtitle}</span>
                                <h3 className="text-4xl font-serif text-white mb-6">{selected.title}</h3>
                                <p className="text-gray-400 font-light leading-relaxed mb-8">
                                    {selected.desc}
                                </p>

                                <div className="space-y-4 border-t border-white/10 pt-8">
                                    <p className="text-white text-sm uppercase tracking-widest">Détails de confection</p>
                                    <ul className="grid grid-cols-2 gap-2">
                                        {selected.features.map(f => (
                                            <li key={f} className="text-gray-500 text-xs flex items-center gap-2">
                                                <div className="w-1 h-1 bg-amber-500 rounded-full" /> {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button className="mt-12 w-full py-4 bg-amber-500 text-black text-xs uppercase font-bold tracking-[0.2em] hover:bg-amber-400 transition-all shadow-[0_10px_20px_rgba(245,158,11,0.15)]">
                                    Demander les mesures
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-32 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
        </section>
    );
}