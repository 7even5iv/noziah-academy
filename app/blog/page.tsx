// app/blog/page.tsx
'use client'
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight, FaRegClock, FaTag, FaEnvelope } from 'react-icons/fa';

// Définition du type pour les articles
export interface BlogPost {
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

// Données des articles - Correspond à la page [slug]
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

export default function BlogPage() {
    return (
        <main className="bg-black text-white min-h-screen pt-28 sm:pt-32 md:pt-40 lg:pt-48 pb-16 sm:pb-20 overflow-x-hidden">
            <div className="container mx-auto px-4 sm:px-6 md:px-20">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16 md:mb-20"
                >
                    <div className="inline-block mb-4 sm:mb-6">
                        <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                        <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-bold block">
                            Journal & Perspectives
                        </span>
                        <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-4 sm:mb-6 md:mb-8 px-2">
                        Le <span className="text-gradient-gold italic">Magazine</span>
                    </h1>

                    <div className="gold-line w-16 sm:w-20 md:w-24 mx-auto mb-4 sm:mb-5 md:mb-6" />

                    <p className="text-gray-400 max-w-2xl mx-auto font-light italic text-sm sm:text-base px-4">
                        Explorez l'univers de la NOZIAH Academy : réflexions sur le luxe, le service d'exception et le rayonnement de l'Afrique.
                    </p>
                </motion.div>

                {/* Liste d'articles */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
                    {posts.map((post, i) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            viewport={{ once: true, amount: 0.3 }}
                            className="group flex flex-col h-full"
                        >
                            <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden mb-5 sm:mb-6 block rounded-xl shadow-2xl">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500" />
                                <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                                    <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-2 sm:px-3 py-0.5 sm:py-1 text-[7px] sm:text-[8px] md:text-[9px] font-bold uppercase tracking-wider rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                            </Link>

                            <div className="flex items-center gap-3 sm:gap-4 text-gray-500 text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-wider mb-3 sm:mb-4">
                                <span className="flex items-center gap-1">
                                    <FaRegClock className="text-yellow-500 text-xs" />
                                    {post.date}
                                </span>
                                <span>•</span>
                                <span>{post.readTime} de lecture</span>
                            </div>

                            <h3 className="text-xl sm:text-2xl font-serif mb-3 sm:mb-4 group-hover:text-yellow-500 transition-colors duration-300 leading-tight">
                                {post.title}
                            </h3>

                            <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-5 sm:mb-6 flex-grow">
                                {post.excerpt}
                            </p>

                            <Link
                                href={`/blog/${post.slug}`}
                                className="inline-flex items-center gap-2 text-yellow-500 text-[8px] sm:text-[9px] md:text-[10px] uppercase font-bold tracking-wider group-hover:gap-3 transition-all duration-300"
                            >
                                Lire l'article <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </div>

            {/* Newsletter */}
            <section className="mt-20 sm:mt-24 md:mt-28 lg:mt-32 border-t border-yellow-500/10 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-16 sm:pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-block p-3 rounded-full bg-yellow-500/10 mb-5 sm:mb-6">
                        <FaEnvelope className="text-yellow-500 text-xl sm:text-2xl" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic mb-3 sm:mb-4">
                        Restez informé de l'excellence
                    </h2>

                    <p className="text-gray-500 mb-6 sm:mb-8 md:mb-10 text-xs sm:text-sm font-light px-4">
                        Inscrivez-vous pour recevoir nos derniers articles et opportunités.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto px-4">
                        <input
                            type="email"
                            placeholder="VOTRE EMAIL"
                            className="bg-transparent border-b border-white/20 py-3 px-2 text-white outline-none focus:border-yellow-500 transition-all duration-300 flex-grow text-xs sm:text-sm placeholder:text-gray-600"
                        />
                        <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 sm:px-8 py-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded-full hover:shadow-gold-lg transition-all duration-300">
                            S'abonner
                        </button>
                    </form>
                </div>
            </section>
        </main>
    );
}