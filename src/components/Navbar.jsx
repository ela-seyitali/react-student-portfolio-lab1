import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Shield, Brain, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';

const NavLinks = [
    { name: 'About', href: '#about', icon: Brain },
    { name: 'Projects', href: '#projects', icon: Terminal },
    { name: 'Contact', href: '#contact', icon: Shield },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-4 left-0 right-0 z-[100] transition-all duration-700 px-6",
            scrolled ? "top-2" : "top-4"
        )}>
            <div className={cn(
                "max-w-7xl mx-auto flex items-center justify-between px-8 py-4 transition-all duration-700",
                scrolled ? "glass-premium rounded-3xl" : "bg-transparent"
            )}>
                <motion.a
                    href="#"
                    className="flex items-center gap-4 group"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] transition-all duration-500 overflow-hidden">
                            <Cpu className="text-white w-7 h-7 relative z-10" />
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-lg border-2 border-dark" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tighter leading-none group-hover:text-primary transition-colors">
                            ELA <span className="text-white">SEYİT ALİ</span>
                        </span>
                        <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase">Security & AI</span>
                    </div>
                </motion.a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    <div className="flex items-center gap-8">
                        {NavLinks.map(link => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="group relative flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-all px-2 py-1"
                            >
                                <link.icon className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all -translate-x-2 group-hover:translate-x-0" />
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </div>
                    <a href="#contact" className="btn-neon !px-8 !py-2.5 text-xs tracking-widest uppercase">
                        Initialize Contact
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="fixed inset-0 top-0 left-0 w-full h-screen bg-dark/95 backdrop-blur-2xl z-[90] md:hidden flex flex-col items-center justify-center gap-12"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {NavLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    onClick={() => setIsOpen(false)}
                                    className="text-4xl font-black text-gray-500 hover:text-primary transition-all flex items-center gap-6"
                                >
                                    <span className="text-xl font-mono text-primary/40 italic">0{i + 1}</span>
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>
                        <motion.a
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="btn-neon !px-12 !py-4 text-sm"
                        >
                            Let's Connect
                        </motion.a>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
