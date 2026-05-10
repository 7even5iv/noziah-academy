// app/contact/page.tsx
'use client'
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
    FaUser, FaEnvelope, FaCalendarAlt, FaCommentDots, FaPaperPlane,
    FaPhoneAlt, FaMapMarkerAlt, FaClock, FaShieldAlt, FaCheckCircle,
    FaStar, FaGem, FaGlobeAfrica, FaArrowRight
} from 'react-icons/fa';
import { MdEvent, MdEmail } from 'react-icons/md';
import emailjs from '@emailjs/browser';
import Link from 'next/link';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        eventType: '',
        vision: ''
    });

    const [isSending, setIsSending] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const formRef = useRef(null);
    const isFormInView = useInView(formRef, { once: true, amount: 0.3 });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);

        try {
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_id',
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_id',
                {
                    from_name: formData.fullName,
                    reply_to: formData.email,
                    phone: formData.phone,
                    event_type: formData.eventType,
                    message: formData.vision
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'public_key'
            );

            setIsSubmitted(true);
            setFormData({ fullName: '', email: '', phone: '', eventType: '', vision: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            alert("Une erreur est survenue. Veuillez nous contacter directement par téléphone.");
        } finally {
            setIsSending(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const contactInfo = [
        { icon: FaPhoneAlt, title: "Téléphone (Paris/Cameroun)", details: ["+33 6 09 07 81 89", "+225 74 75 86 925"] },
        { icon: MdEmail, title: "Email Direct", details: ["nelly.nguelet@gmail.com"] },
        { icon: FaMapMarkerAlt, title: "Sièges", details: ["Yaoundé (Bastos / Golf)", "Paris, France"] },
        { icon: FaGlobeAfrica, title: "Vision", details: ["Former ici", "Réussir ici", "Briller en Afrique"] }
    ];

    const eventTypes = [
        { value: "gala", label: "GALA / SOIRÉE PRIVÉE" },
        { value: "corporate", label: "ACCUEIL CORPORATE / VIP" },
        { value: "formation", label: "FORMATION ÉLÈVE / ENTREPRISE" },
        { value: "invest", label: "DOSSIER INVESTISSEUR" }
    ];

    return (
        <main className="bg-black text-white min-h-screen overflow-x-hidden pt-28 sm:pt-32 md:pt-40 lg:pt-48">

            {/* 1. HERO SECTION */}
            <section className="relative pb-12 sm:pb-16 md:pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-yellow-500/20 via-transparent to-transparent rounded-full blur-3xl" />
                </div>

                <div className="container mx-auto px-4 sm:px-6 md:px-20 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block mb-4 sm:mb-6">
                            <div className="gold-line w-12 sm:w-16 mx-auto mb-2 sm:mb-3" />
                            <span className="text-yellow-500 uppercase tracking-[0.3em] text-[8px] sm:text-[9px] md:text-[10px] font-bold block">
                                L'Excellence à votre écoute
                            </span>
                            <div className="gold-line w-12 sm:w-16 mx-auto mt-2 sm:mt-3" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-4 sm:mb-6 md:mb-8 leading-tight px-2">
                            Initier une <br />
                            <span className="text-gradient-gold italic">Collaboration</span>
                        </h1>

                        <p className="text-gray-400 text-base sm:text-lg md:text-xl font-light italic max-w-2xl mx-auto px-4">
                            "Chaque projet prestigieux commence par un échange exclusif."
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-4 sm:px-6 md:px-20 pb-16 sm:pb-20 md:pb-24 lg:pb-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">

                    {/* 2. FORMULAIRE */}
                    <motion.div
                        ref={formRef}
                        initial={{ opacity: 0, x: -30 }}
                        animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        className="relative"
                    >
                        <div className="bg-gradient-to-br from-zinc-900/50 to-black/50 border border-yellow-500/20 p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl backdrop-blur-sm shadow-2xl">
                            <h2 className="text-2xl sm:text-3xl font-serif mb-6 sm:mb-8 italic">
                                Votre Demande <span className="text-yellow-500">Privée</span>
                            </h2>

                            {isSubmitted && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 sm:mb-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center gap-3"
                                >
                                    <FaCheckCircle className="text-yellow-500 text-sm sm:text-base" />
                                    <span className="text-yellow-500 text-xs sm:text-sm">Votre message a été transmis à Nelly Nguelet.</span>
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                                <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                                    <div className="relative border-b border-white/10 focus-within:border-yellow-500 transition-colors group">
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="NOM COMPLET"
                                            required
                                            className="w-full bg-transparent py-3 sm:py-4 text-xs sm:text-sm outline-none uppercase tracking-wider text-white placeholder:text-gray-600"
                                        />
                                    </div>
                                    <div className="relative border-b border-white/10 focus-within:border-yellow-500 transition-colors group">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="EMAIL PROFESSIONNEL"
                                            required
                                            className="w-full bg-transparent py-3 sm:py-4 text-xs sm:text-sm outline-none uppercase tracking-wider text-white placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                <div className="relative border-b border-white/10 focus-within:border-yellow-500 transition-colors">
                                    <select
                                        name="eventType"
                                        value={formData.eventType}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent py-3 sm:py-4 text-xs sm:text-sm outline-none uppercase tracking-wider appearance-none text-gray-400 cursor-pointer"
                                    >
                                        <option value="" className="bg-black text-gray-500">TYPE DE PROJET</option>
                                        {eventTypes.map((type) => (
                                            <option key={type.value} value={type.value} className="bg-black text-white">
                                                {type.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="relative border-b border-white/10 focus-within:border-yellow-500 transition-colors">
                                    <textarea
                                        name="vision"
                                        value={formData.vision}
                                        onChange={handleChange}
                                        placeholder="VOTRE VISION EN QUELQUES MOTS"
                                        rows={4}
                                        required
                                        className="w-full bg-transparent py-3 sm:py-4 text-xs sm:text-sm outline-none uppercase tracking-wider resize-none text-white placeholder:text-gray-600"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="group relative w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold py-4 sm:py-5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.3em] hover:shadow-gold-lg transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSending ? (
                                        "Transmission..."
                                    ) : (
                                        <span className="flex items-center justify-center gap-2 sm:gap-3">
                                            Envoyer la requête
                                            <FaPaperPlane className="text-xs sm:text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </span>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* 3. INFORMATIONS DE CONTACT */}
                    <div className="space-y-8 sm:space-y-10 md:space-y-12">
                        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                            {contactInfo.map((info, index) => {
                                const Icon = info.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        viewport={{ once: true }}
                                        className="p-5 sm:p-6 md:p-8 border border-white/10 rounded-xl bg-white/5 hover:border-yellow-500/30 transition-all duration-500 group"
                                    >
                                        <div className="p-2 sm:p-3 rounded-full bg-yellow-500/10 w-fit mb-4 sm:mb-6 group-hover:bg-yellow-500/20 transition-colors">
                                            <Icon className="text-yellow-500 text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300" />
                                        </div>
                                        <h3 className="text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold mb-3 sm:mb-4 opacity-60">
                                            {info.title}
                                        </h3>
                                        {info.details.map((detail, idx) => (
                                            <p key={idx} className="text-white font-serif text-sm sm:text-base md:text-lg leading-relaxed">
                                                {detail}
                                            </p>
                                        ))}
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Carte stylisée */}
                        <div className="h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15923.4116812832!2d11.5103649!3d3.8823467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf7a309b7523%3A0x334460f381f9a1f4!2sBastos%2C%20Yaound%C3%A9!5e0!3m2!1sfr!2scm!4v1713495000000!5m2!1sfr!2scm"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                className="w-full h-full object-cover"
                            ></iframe>
                        </div>

                        {/* Citation */}
                        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 sm:p-8 text-black text-center rounded-xl">
                            <FaGem className="text-black text-2xl sm:text-3xl mx-auto mb-3 sm:mb-4 opacity-50" />
                            <p className="font-serif italic text-base sm:text-lg md:text-xl">
                                "Former ici, Réussir ici, Briller en Afrique."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}