// app/blog/[slug]/page.tsx
'use client'
import { motion } from 'framer-motion';
import { FaArrowLeft, FaShareAlt, FaTwitter, FaLinkedin, FaFacebook, FaRegClock, FaTag, FaUser } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';
import { notFound } from 'next/navigation';
import * as React from 'react';

// Interface correspondant à celle de la page blog
interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
    author: string;
    readTime: string;
    tags: string[];
}

// Données des articles - Identiques à la page blog
const posts: BlogPost[] = [
    {
        slug: "lart-du-protocole-diplomatique",
        title: "L'Art du Protocole Diplomatique à Yaoundé",
        excerpt: "Comment maîtriser les codes de l'accueil lors des sommets internationaux au Cameroun.",
        date: "12 Avril 2024",
        category: "Protocole",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071",
        author: "Rédaction Noziah",
        readTime: "5 min",
        tags: ["Protocole", "Diplomatie", "Yaoundé", "Excellence"]
    },
    {
        slug: "tendances-luxe-africain-2024",
        title: "Les Tendances du Luxe Africain en 2024",
        excerpt: "L'Afrique redéfinit les standards mondiaux du service haut de gamme.",
        date: "05 Avril 2024",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069",
        author: "Rédaction Noziah",
        readTime: "4 min",
        tags: ["Luxe", "Tendances", "Afrique", "Innovation"]
    },
    {
        slug: "formation-hotesses-excellence",
        title: "Formation d'Excellence : Plus qu'un métier, une posture",
        excerpt: "Pourquoi la rigueur internationale est la clé du succès pour nos ambassadeurs.",
        date: "28 Mars 2024",
        category: "Académie",
        image: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=2070",
        author: "Rédaction Noziah",
        readTime: "6 min",
        tags: ["Formation", "Excellence", "Carrière", "Savoir-être"]
    }
];

// Fonction pour obtenir un article par son slug
function getPostBySlug(slug: string): BlogPost | undefined {
    return posts.find(post => post.slug === slug);
}

// Fonction pour obtenir les articles précédent et suivant
function getAdjacentPosts(currentSlug: string): { prev: BlogPost | null; next: BlogPost | null } {
    const currentIndex = posts.findIndex(post => post.slug === currentSlug);
    return {
        prev: currentIndex > 0 ? posts[currentIndex - 1] : null,
        next: currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null
    };
}

interface BlogPostPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default function BlogPost({ params }: BlogPostPageProps) {
    const [showShareOptions, setShowShareOptions] = useState(false);

    // Correction: utilisation de React.use() pour unwrap le Promise params
    const unwrappedParams = React.use(params);
    const slug = unwrappedParams.slug;

    const post = getPostBySlug(slug);
    const { prev, next } = getAdjacentPosts(slug);

    // Si l'article n'existe pas, afficher une page 404
    if (!post) {
        notFound();
    }

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    const shareLinks = [
        { name: 'Twitter', icon: FaTwitter, url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
        { name: 'LinkedIn', icon: FaLinkedin, url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
        { name: 'Facebook', icon: FaFacebook, url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` }
    ];

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shareUrl);
        alert('Lien copié dans le presse-papier !');
    };

    return (
        <main className="bg-black text-white min-h-screen pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-16 sm:pb-20 overflow-x-hidden">
            <article className="max-w-3xl mx-auto px-4 sm:px-6">

                {/* Retour au blog */}
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-yellow-500 text-[9px] sm:text-[10px] uppercase tracking-wider mb-8 sm:mb-10 md:mb-12 hover:gap-3 transition-all duration-300 group"
                >
                    <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
                    Retour au magazine
                </Link>

                {/* Header */}
                <header className="mb-10 sm:mb-12 md:mb-16">
                    <div className="inline-block mb-4">
                        <div className="gold-line w-8 sm:w-10 mb-2" />
                        <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-bold block">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 sm:mb-8">
                        {post.title}
                    </h1>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-5 sm:py-6 border-y border-white/10">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center font-serif italic text-yellow-500 text-sm">
                                {post.author.charAt(0)}
                            </div>
                            <div>
                                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-wide">{post.author}</p>
                                <div className="flex items-center gap-2 text-gray-500 text-[8px] sm:text-[9px]">
                                    <span>Publié le {post.date}</span>
                                    <span>•</span>
                                    <span>{post.readTime} de lecture</span>
                                </div>
                            </div>
                        </div>

                        {/* Bouton de partage */}
                        <div className="relative">
                            <button
                                onClick={() => setShowShareOptions(!showShareOptions)}
                                className="text-yellow-500 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
                            >
                                <FaShareAlt />
                            </button>

                            {showShareOptions && (
                                <div className="absolute right-0 mt-2 bg-black border border-yellow-500/30 rounded-lg shadow-xl z-10 min-w-[160px]">
                                    {shareLinks.map((link) => {
                                        const Icon = link.icon;
                                        return (
                                            <a
                                                key={link.name}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-yellow-500 hover:bg-white/5 transition-colors text-xs"
                                            >
                                                <Icon className="text-sm" />
                                                {link.name}
                                            </a>
                                        );
                                    })}
                                    <button
                                        onClick={copyToClipboard}
                                        className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-yellow-500 hover:bg-white/5 transition-colors text-xs border-t border-white/10"
                                    >
                                        Copier le lien
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Image de couverture */}
                <div className="my-8 sm:my-10 md:my-12 aspect-video overflow-hidden rounded-xl border border-yellow-500/10">
                    <img
                        src={post.image}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        alt={post.title}
                    />
                </div>

                {/* Contenu de l'article */}
                <div className="prose prose-invert max-w-none font-light leading-relaxed text-gray-300">
                    <p className="text-base sm:text-lg md:text-xl italic text-yellow-500/80 mb-6 sm:mb-8 font-light leading-relaxed">
                        L'accueil de haut niveau à Yaoundé ne se limite pas à un sourire. C'est une chorégraphie précise,
                        un langage silencieux qui témoigne du respect et de la grandeur des institutions.
                    </p>

                    <h2 className="text-yellow-500 font-serif text-xl sm:text-2xl mt-10 sm:mt-12 mb-4 sm:mb-6 uppercase tracking-tight">
                        Le Savoir-être à l'Africaine
                    </h2>

                    <p className="mb-5 sm:mb-6 text-sm sm:text-base">
                        Lorsqu'on accueille une délégation internationale au Hilton de Yaoundé ou au Palais des Congrès,
                        chaque détail compte. La posture, la distance physique, et même l'ordre de préséance lors du service
                        du thé ou du café sont des éléments cruciaux de la NOZIAH Academy...
                    </p>

                    <p className="mb-5 sm:mb-6 text-sm sm:text-base">
                        "Former ici pour briller en Afrique." Ce slogan prend tout son sens quand nos élèves maîtrisent
                        non seulement le protocole diplomatique français, mais y insufflent cette chaleur et cette dignité
                        camerounaise qui font notre force unique.
                    </p>

                    {/* Bloc de citation */}
                    <div className="my-8 sm:my-10 p-5 sm:p-6 md:p-8 bg-yellow-500/5 border-l-2 border-yellow-500 rounded-r-xl">
                        <p className="text-white italic text-sm sm:text-base md:text-lg leading-relaxed">
                            "L'excellence dans le service n'est pas une option, c'est une responsabilité.
                            Chaque geste, chaque parole doit refléter la grandeur de notre continent."
                        </p>
                        <p className="text-yellow-500 text-xs sm:text-sm mt-3 font-medium">
                            — Nelly Nguelet, Fondatrice de NOZIAH Academy
                        </p>
                    </div>

                    <h2 className="text-yellow-500 font-serif text-xl sm:text-2xl mt-10 sm:mt-12 mb-4 sm:mb-6 uppercase tracking-tight">
                        Une Formation d'Excellence
                    </h2>

                    <p className="mb-5 sm:mb-6 text-sm sm:text-base">
                        La NOZIAH Academy propose une formation complète aux métiers du service haut de gamme,
                        alliant rigueur internationale et chaleur africaine. Nos ambassadeurs sont préparés à
                        intervenir dans les contextes les plus exigeants : sommets diplomatiques, événements
                        d'État, galas de prestige et accueil VIP.
                    </p>

                    <p className="text-sm sm:text-base">
                        Rejoignez l'élite du service africain et devenez un ambassadeur de l'excellence continentale.
                    </p>
                </div>

                {/* Tags */}
                <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10">
                    <div className="flex items-center gap-2 mb-3">
                        <FaTag className="text-yellow-500 text-xs" />
                        <span className="text-gray-500 text-[9px] sm:text-[10px] uppercase tracking-wider">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <span key={tag} className="text-[8px] sm:text-[9px] text-gray-500 bg-white/5 px-3 py-1 rounded-full hover:bg-yellow-500/10 hover:text-yellow-500 transition-colors cursor-pointer">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Navigation entre articles */}
                <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">
                    {prev ? (
                        <Link
                            href={`/blog/${prev.slug}`}
                            className="text-yellow-500 text-[9px] sm:text-[10px] uppercase tracking-wider hover:gap-2 transition-all duration-300 flex items-center gap-1 group"
                        >
                            <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
                            Article précédent
                        </Link>
                    ) : (
                        <div />
                    )}

                    {next ? (
                        <Link
                            href={`/blog/${next.slug}`}
                            className="text-yellow-500 text-[9px] sm:text-[10px] uppercase tracking-wider hover:gap-2 transition-all duration-300 flex items-center gap-1 group justify-end"
                        >
                            Article suivant
                            <FaArrowLeft className="text-xs rotate-180 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>
            </article>
        </main>
    );
}