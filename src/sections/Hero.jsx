import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { Github, Linkedin, Mail, ArrowDown, FileText, Cpu, Shield, Brain } from 'lucide-react';

const Hero = () => {
    const el = useRef(null);

    useEffect(() => {
        const typed = new Typed(el.current, {
            strings: [
                'AI Engineer',
                'Cyber Security Specialist',
                'Full Stack Developer',
                'Data Analyst'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true,
            backDelay: 2000,
        });

        return () => typed.destroy();
    }, []);

    return (
        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 12, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="mb-8"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-4">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary-light text-sm font-bold backdrop-blur-md">
                                Available for new opportunities
                            </span>
                            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary animate-pulse">
                                <span className="w-2 h-2 rounded-full bg-primary" />
                                Working on: CodeQualityAI
                            </div>
                        </div>
                        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md relative mt-4">
                            <div className="flex gap-4">
                                <Cpu className="text-primary w-5 h-5 animate-pulse" />
                                <Shield className="text-secondary w-5 h-5 animate-pulse delay-75" />
                                <Brain className="text-accent-blue w-5 h-5 animate-pulse delay-150" />
                            </div>
                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full border-4 border-dark animate-pulse" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-center"
                    >
                        <h2 className="text-primary-light font-mono tracking-[0.3em] uppercase text-sm font-bold mb-6">
                            Next-Gen Solutions
                        </h2>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter leading-none">
                            <span className="text-white">FUTURE</span><br />
                            <span className="neon-text">REDEFINED</span>
                        </h1>

                        <div className="text-2xl md:text-4xl text-gray-400 font-bold mb-12 h-12">
                            I am a <span ref={el} className="text-white border-b-4 border-primary pb-1"></span>
                        </div>

                        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed h-auto">
                            Designing and securing the intelligent systems of tomorrow.
                            Specializing in <span className="text-white font-semibold">Defensive AI</span> and
                            <span className="text-white font-semibold"> Cloud-Native Security</span>.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-6">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#projects"
                                className="btn-neon group flex items-center gap-3 !px-12 !py-5 text-lg"
                            >
                                Explore My Work
                                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#"
                                className="flex items-center gap-3 px-12 py-5 rounded-full font-bold border border-white/10 glass-premium hover:border-primary/50 transition-all text-lg group"
                            >
                                <FileText className="w-6 h-6 group-hover:scale-110 transition-transform text-primary" />
                                Download CV
                            </motion.a>
                        </div>

                        {/* Social Stats/Links */}
                        <div className="mt-20 flex flex-wrap items-center justify-center gap-12 border-t border-white/5 pt-12">
                            {[
                                { Icon: Github, href: "https://github.com/ela-seyitali", label: "GitHub", count: "14+ Repos" },
                                { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", count: "500+ Connections" },
                                { Icon: Mail, href: "mailto:contact@elaseyitali.com", label: "Email", count: "Quick Response" }
                            ].map(({ Icon, href, label, count }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + i * 0.1 }}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                                        <Icon className="w-6 h-6 text-gray-400 group-hover:text-primary group-hover:scale-110 transition-all" />
                                    </div>
                                    <div className="text-left hidden md:block">
                                        <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{label}</div>
                                        <div className="text-sm text-white font-medium">{count}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 vertical-text">Scroll</span>
                <div className="w-6 h-12 rounded-full border-2 border-white/10 flex justify-center pt-2 p-1">
                    <motion.div
                        animate={{ y: [0, 16, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1.5 h-3 bg-gradient-to-b from-primary to-secondary rounded-full shadow-[0_0_10px_#8b5cf6]"
                    />
                </div>
            </motion.div>

            {/* Side Labels */}
            <div className="hidden xl:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col gap-8 items-center z-50">
                <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-primary to-transparent" />
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-500 -rotate-90">Developer</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-500 -rotate-90 mt-12">Researcher</span>
                <div className="w-[1px] h-20 bg-gradient-to-b from-primary via-secondary to-transparent" />
            </div>
        </section>
    );
};

export default Hero;
