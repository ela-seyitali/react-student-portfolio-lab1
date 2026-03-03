import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Brain, Database, Layers, Layout, Award, Zap, Users, Target, Cpu } from 'lucide-react';

const Skills = [
    { name: 'AI & Machine Learning', level: 92, icon: Brain, color: 'from-purple-500 to-indigo-500' },
    { name: 'Cyber Security', level: 88, icon: ShieldCheck, color: 'from-blue-500 to-cyan-500' },
    { name: 'Full Stack Development', level: 85, icon: Code2, color: 'from-pink-500 to-rose-500' },
    { name: 'NLP & Data Analysis', level: 90, icon: Target, color: 'from-amber-500 to-orange-500' },
];

const Experience = [
    { year: '2025', title: 'AI Research Lead', company: 'EVGuard Project', desc: 'Developed anomaly detection models for EV charging stations.' },
    { year: '2024', title: 'Security Consultant', company: 'Freelance', desc: 'Conducted vulnerability assessments and security audits.' },
    { year: '2023', title: 'Software Engineering', company: 'University', desc: 'Started journey into the core of computing and logic.' },
];

const About = () => {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20 items-start">
                    {/* Left Side: Bio & Timeline */}
                    <div className="flex-1 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black mb-8">
                                Architecting <span className="neon-text">Security</span> <br />
                                & Intelligence
                            </h2>
                            <p className="text-gray-400 text-xl leading-relaxed mb-8">
                                As a Software Engineer specializing in <span className="text-white font-bold">AI & Cybersecurity</span>,
                                I build digital fortresses that think. My work focuses on creating defensive
                                AI models that can anticipate and neutralize threats before they manifest.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { icon: Zap, title: "Efficiency", desc: "Optimizing code for maximum performance." },
                                    { icon: ShieldCheck, title: "Security", desc: "First-principle secure design." },
                                    { icon: Brain, title: "Intelligence", desc: "Self-learning adaptive systems." },
                                    { icon: Users, title: "Collaboration", desc: "Thriving in team environments." }
                                ].map((item, i) => (
                                    <div key={i} className="p-4 rounded-xl glass border-white/5 flex gap-4">
                                        <item.icon className="w-6 h-6 text-primary shrink-0" />
                                        <div>
                                            <h4 className="text-white font-bold text-sm">{item.title}</h4>
                                            <p className="text-xs text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Timeline */}
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold flex items-center gap-3">
                                <Award className="text-primary" />
                                Career Journey
                            </h3>
                            <div className="relative pl-8 space-y-12 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-primary before:via-secondary before:to-transparent">
                                {Experience.map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.2 }}
                                        className="relative"
                                    >
                                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 rounded-full bg-dark border-2 border-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                                        <span className="text-primary-light font-mono text-sm font-bold">{item.year}</span>
                                        <h4 className="text-xl font-bold text-white mt-1">{item.title}</h4>
                                        <div className="text-gray-500 text-sm mb-2">{item.company}</div>
                                        <p className="text-gray-400 text-sm">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Skill Bars */}
                    <div className="flex-1 w-full lg:sticky lg:top-32">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-dark-surface/50 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl"
                        >
                            <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                                <Cpu className="text-secondary" />
                                Core Expertise
                            </h3>

                            <div className="space-y-10">
                                {Skills.map((skill, i) => (
                                    <div key={skill.name} className="group relative">
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-10 opacity-70 group-hover:opacity-100 transition-opacity`}>
                                                    <skill.icon className="w-5 h-5 text-white" />
                                                </div>
                                                <span className="font-bold text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <span className="text-2xl font-black text-white group-hover:text-primary transition-colors">{skill.level}%</span>
                                            </div>
                                        </div>
                                        <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-[2px] border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: i * 0.2, ease: "circOut" }}
                                                className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative shadow-[0_0_15px_rgba(236,72,153,0.3)]`}
                                            >
                                                <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                            </motion.div>
                                        </div>
                                        <div className="absolute -top-12 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-primary p-2 rounded-lg text-[10px] font-bold text-white shadow-xl pointer-events-none">
                                            Expert Proficiency
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-12 mt-4 border-t border-white/5">
                                {[
                                    { label: "Projects", val: "6+" },
                                    { label: "AI Apps", val: "3" },
                                    { label: "Security", val: "2" },
                                ].map(stat => (
                                    <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/2 hover:bg-white/5 transition-colors">
                                        <div className="text-xl md:text-2xl font-black text-white">{stat.val}</div>
                                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
