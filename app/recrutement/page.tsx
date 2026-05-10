// app/recrutement/page.tsx
'use client'
import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
    FaUser, FaEnvelope, FaRulerVertical, FaCity, FaLanguage,
    FaBriefcase, FaPaperPlane, FaCheckCircle, FaUpload, FaArrowLeft,
    FaStar, FaGem, FaLinkedin, FaInstagram, FaFileAlt, FaPhone,
    FaTrash, FaEye, FaImage, FaGlobeAfrica, FaArrowRight
} from 'react-icons/fa';
import Link from 'next/link';

export default function RecrutementPage() {
    const form = useRef<HTMLFormElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isSending, setIsSending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [uploadedImages, setUploadedImages] = useState<{ file: File; preview: string; type: string }[]>([]);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        user_phone: '',
        user_height: '',
        user_city: '',
        user_languages: '',
        user_experience: '',
        user_motivation: ''
    });

    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut" as const
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setUploadError(null);

        if (uploadedImages.length + files.length > 3) {
            setUploadError("Veuillez limiter à 3 photos pour assurer l'envoi");
            return;
        }

        const validImages = files.filter(file => {
            if (!file.type.startsWith('image/')) return false;
            if (file.size > 2 * 1024 * 1024) {
                setUploadError("Chaque image doit faire moins de 2MB");
                return false;
            }
            return true;
        });

        const newImages = validImages.map(file => ({
            file,
            preview: URL.createObjectURL(file),
            type: file.type
        }));
        setUploadedImages(prev => [...prev, ...newImages]);
    };

    const removeImage = (index: number) => {
        URL.revokeObjectURL(uploadedImages[index].preview);
        setUploadedImages(prev => prev.filter((_, i) => i !== index));
    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    const sendEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);

        try {
            const imagesBase64 = await Promise.all(uploadedImages.map(img => fileToBase64(img.file)));

            const templateParams = {
                ...formData,
                images_count: uploadedImages.length,
                attachment: imagesBase64[0] || "",
                photo_link: "Photos jointes au mail"
            };

            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                templateParams,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            );

            setIsSuccess(true);
        } catch (error) {
            console.error('Erreur:', error);
            alert("Erreur lors de l'envoi. Vérifiez la taille de vos photos.");
        } finally {
            setIsSending(false);
        }
    };

    if (isSuccess) {
        return (
            <main className="min-h-screen bg-black flex items-center justify-center px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center max-w-md"
                >
                    <div className="inline-block p-4 rounded-full bg-yellow-500/20 mb-6">
                        <FaCheckCircle className="text-yellow-500 w-16 h-16 sm:w-20 sm:h-20" />
                    </div>
                    <h2 className="text-white font-serif text-3xl sm:text-4xl mb-4">
                        Candidature <span className="text-gradient-gold">Transmise</span>
                    </h2>
                    <p className="text-gray-400 font-light italic text-sm sm:text-base">
                        "Réussir ici, Briller en Afrique."
                    </p>
                    <Link href="/">
                        <button className="mt-8 sm:mt-10 border border-yellow-500 text-yellow-500 px-6 sm:px-8 py-3 uppercase text-[9px] sm:text-[10px] tracking-widest rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300">
                            Retour à l'accueil
                        </button>
                    </Link>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="bg-black min-h-screen overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10 sm:mb-16"
                >
                    <div className="inline-block mb-4 sm:mb-6">
                        <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                        <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[10px] font-light flex items-center justify-center gap-2">
                            <FaStar className="text-yellow-500 text-xs" />
                            CAREERS — YAOUNDÉ
                        </span>
                        <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-4 sm:mb-6 leading-tight px-2">
                        Rejoindre l' <span className="text-gradient-gold italic">Elite</span>
                    </h1>

                    <p className="text-gray-500 italic font-light text-sm sm:text-base px-4">
                        "Former ici, Réussir ici, Briller en Afrique"
                    </p>
                </motion.div>

                {/* Formulaire */}
                <motion.div
                    ref={sectionRef}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={fadeInUp}
                >
                    <form ref={form} onSubmit={sendEmail} className="bg-gradient-to-br from-zinc-900/50 to-black/50 border border-white/10 p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl backdrop-blur-sm shadow-2xl">
                        <div className="space-y-8 sm:space-y-10 md:space-y-12">

                            {/* Section 1 : Identité */}
                            <div>
                                <h3 className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold mb-5 sm:mb-6 flex items-center gap-2">
                                    <FaUser className="text-sm" /> Informations personnelles
                                </h3>
                                <div className="grid md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Nom Complet *</label>
                                        <div className="relative">
                                            <FaUser className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_name" type="text" required onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Email de contact *</label>
                                        <div className="relative">
                                            <FaEnvelope className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_email" type="email" required onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Téléphone</label>
                                        <div className="relative">
                                            <FaPhone className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_phone" type="tel" onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2 : Profil */}
                            <div>
                                <h3 className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold mb-5 sm:mb-6 flex items-center gap-2">
                                    <FaGem className="text-sm" /> Profil
                                </h3>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Taille (cm)</label>
                                        <div className="relative">
                                            <FaRulerVertical className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_height" type="number" onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Ville de résidence</label>
                                        <div className="relative">
                                            <FaCity className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_city" type="text" onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[9px] sm:text-[10px] uppercase tracking-wider text-yellow-500/70 font-medium">Langues</label>
                                        <div className="relative">
                                            <FaLanguage className="absolute left-0 top-1/2 -translate-y-1/2 text-yellow-500/40 text-xs sm:text-sm" />
                                            <input name="user_languages" type="text" onChange={handleChange} className="w-full bg-transparent border-b border-gray-700 pl-6 sm:pl-8 py-2 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 3 : Casting Photo */}
                            <div className="space-y-5 sm:space-y-6">
                                <h3 className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                                    <FaImage /> Casting Photo (Portrait & Pied)
                                </h3>

                                <div
                                    className="border-2 border-dashed border-yellow-500/20 rounded-xl p-8 sm:p-10 text-center hover:border-yellow-500/50 transition-all duration-300 cursor-pointer bg-yellow-500/5 hover:bg-yellow-500/10"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                                    <FaUpload className="text-yellow-500 text-2xl sm:text-3xl mx-auto mb-3 sm:mb-4" />
                                    <p className="text-gray-400 text-xs sm:text-sm">Cliquez pour ajouter vos photos de casting</p>
                                    <p className="text-[8px] sm:text-[9px] text-gray-600 mt-2">Maximum 3 photos (2MB chacune)</p>
                                </div>

                                {uploadError && (
                                    <p className="text-red-500 text-xs text-center">{uploadError}</p>
                                )}

                                {uploadedImages.length > 0 && (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                                        {uploadedImages.map((img, index) => (
                                            <div key={index} className="relative aspect-square border border-yellow-500/20 rounded-lg overflow-hidden group">
                                                <img src={img.preview} className="w-full h-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                >
                                                    <FaTrash size={10} className="text-white" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Section 4 : Motivation */}
                            <div className="space-y-3 sm:space-y-4">
                                <h3 className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                                    <FaBriefcase /> Votre Motivation
                                </h3>
                                <textarea
                                    name="user_motivation"
                                    rows={4}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border border-white/10 rounded-xl p-4 text-white text-sm outline-none focus:border-yellow-500 transition-all duration-300 resize-none"
                                    placeholder="Décrivez votre parcours et vos motivations..."
                                />
                            </div>

                            {/* Bouton de soumission */}
                            <div className="text-center pt-6 sm:pt-8">
                                <button
                                    type="submit"
                                    disabled={isSending || uploadedImages.length === 0}
                                    className="group relative bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 sm:px-12 md:px-16 py-4 sm:py-5 rounded-full uppercase text-[9px] sm:text-[10px] tracking-[0.3em] font-bold hover:shadow-gold-lg transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                                >
                                    {isSending ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                            Envoi en cours...
                                        </>
                                    ) : (
                                        <>
                                            <FaPaperPlane className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            Soumettre ma candidature
                                        </>
                                    )}
                                </button>

                                {!isSending && uploadedImages.length === 0 && (
                                    <p className="text-yellow-500/50 text-[9px] sm:text-[10px] mt-4 uppercase italic">
                                        Veuillez ajouter vos photos pour soumettre
                                    </p>
                                )}
                            </div>
                        </div>
                    </form>
                </motion.div>

                {/* Réseaux sociaux */}
                <div className="mt-10 sm:mt-12 text-center">
                    <p className="text-gray-500 text-[9px] sm:text-[10px] uppercase tracking-wider mb-4">Suivez-nous</p>
                    <div className="flex justify-center gap-5 sm:gap-6">
                        <a href="#" className="text-gray-500 hover:text-yellow-500 transition-colors duration-300">
                            <FaLinkedin size={20} />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-yellow-500 transition-colors duration-300">
                            <FaInstagram size={20} />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-yellow-500 transition-colors duration-300">
                            <FaGlobeAfrica size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}