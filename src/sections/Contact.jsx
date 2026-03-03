import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Linkedin, Github, Twitter, CheckCircle2, Loader2, AlertCircle, Phone, Download } from 'lucide-react';
import emailjs from 'emailjs-com';

const Contact = () => {
    const [formState, setFormState] = useState('idle'); // idle, loading, success, error
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const form = useRef();

    const validate = () => {
        let newErrors = {};
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.message) newErrors.message = "Message is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setFormState('loading');

        // Note: You would normally use your actual Service ID, Template ID, and Public Key here
        // For demonstration, I'm using a simulation with a slight delay
        // If the user provides keys, they can easily replace them.

        try {
            // Simulation of EmailJS call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Real implementation would look like this:
            // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY');

            setFormState('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setFormState('idle'), 5000);
        } catch (error) {
            setFormState('error');
            setTimeout(() => setFormState('idle'), 5000);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user type
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Info Side */}
                    <div className="flex-1 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                                Let's Start a <br />
                                <span className="neon-text">Conversation</span>
                            </h2>
                            <p className="text-gray-400 text-xl mb-12 leading-relaxed">
                                I'm currently looking for new opportunities and collaborations
                                in <span className="text-white font-bold">AI Research</span> and
                                <span className="text-white font-bold"> Cybersecurity</span>.
                                My inbox is always open.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                                {[
                                    { Icon: Mail, label: 'Email', val: 'contact@elaseyitali.com', href: 'mailto:contact@elaseyitali.com' },
                                    { Icon: Phone, label: 'Phone', val: '+90 5XX XXX XX XX', href: 'tel:+905000000000' },
                                    { Icon: MapPin, label: 'Location', val: 'Eskişehir, Turkey', href: '#' },
                                    { Icon: Linkedin, label: 'LinkedIn', val: 'ela-seyitali', href: '#' },
                                ].map(({ Icon, label, val, href }) => (
                                    <a
                                        href={href}
                                        key={label}
                                        className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all group"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <Icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</div>
                                        <div className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate">{val}</div>
                                    </a>
                                ))}
                            </div>

                            <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all font-bold group">
                                <Download className="w-5 h-5 text-primary group-hover:animate-bounce" />
                                Download Full Resume (PDF)
                            </button>
                        </motion.div>

                        {/* Map Embed Simulation / Style */}
                        <div className="relative h-64 rounded-[2rem] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                            <div className="absolute inset-0 bg-dark/20 z-10 pointer-events-none" />
                            <iframe
                                title="Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196238.20464243174!2d30.38044754746401!3d39.784439169622995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cc159f403986a7%3A0x6734795368a5c4e3!2sEski%C5%9Fehir!5e0!3m2!1sen!2str!4v1709450000000"
                                className="w-full h-full border-none opacity-60"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="flex-1 lg:max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-dark-surface/80 backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden"
                        >
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 blur-[60px] rounded-full" />

                            <AnimatePresence mode="wait">
                                {formState === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="py-12 text-center flex flex-col items-center justify-center min-h-[400px]"
                                    >
                                        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                                            <CheckCircle2 className="w-12 h-12 text-green-500" />
                                        </div>
                                        <h3 className="text-3xl font-black mb-4">Transmission Successful!</h3>
                                        <p className="text-gray-400 text-lg">Thank you for reaching out. My digital assistant has received your message and I'll respond personally within 24 hours.</p>
                                        <button
                                            onClick={() => setFormState('idle')}
                                            className="mt-10 px-8 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-sm font-bold"
                                        >
                                            Send Another Message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form key="form" ref={form} onSubmit={handleSubmit} className="space-y-8 relative z-10">
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                                                <div className="relative">
                                                    <input
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder="e.g. Nicola Tesla"
                                                        className={`w-full bg-white/5 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-medium`}
                                                    />
                                                    {errors.name && <AlertCircle className="absolute right-4 top-4 w-5 h-5 text-red-500/70" />}
                                                </div>
                                                {errors.name && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{errors.name}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                                                <div className="relative">
                                                    <input
                                                        name="email"
                                                        type="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="e.g. tesla@energy.com"
                                                        className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-medium`}
                                                    />
                                                    {errors.email && <AlertCircle className="absolute right-4 top-4 w-5 h-5 text-red-500/70" />}
                                                </div>
                                                {errors.email && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{errors.email}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Your Message</label>
                                                <div className="relative">
                                                    <textarea
                                                        name="message"
                                                        rows="5"
                                                        value={formData.message}
                                                        onChange={handleChange}
                                                        placeholder="How can we build the future together?"
                                                        className={`w-full bg-white/5 border ${errors.message ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-medium resize-none`}
                                                    ></textarea>
                                                </div>
                                                {errors.message && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{errors.message}</p>}
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={formState === 'loading'}
                                            className="w-full btn-neon flex items-center justify-center gap-4 !py-5 text-lg group disabled:opacity-50"
                                        >
                                            {formState === 'loading' ? (
                                                <>
                                                    <Loader2 className="w-6 h-6 animate-spin text-white" />
                                                    Initializing transmission...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                    Establish Connection
                                                </>
                                            )}
                                        </button>

                                        {formState === 'error' && (
                                            <motion.p
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-red-500 text-sm text-center font-bold"
                                            >
                                                Transmission failed. Please check your signal and try again.
                                            </motion.p>
                                        )}
                                    </form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
