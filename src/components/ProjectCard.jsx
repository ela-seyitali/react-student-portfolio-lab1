import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink, Shield, Cpu, Code, Brain, Layout, ArrowRight } from 'lucide-react';

const ProjectCard = ({ project, onOpenDetails }) => {
    const cardRef = useRef(null);

    // 3D Tilt Effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'AI': return <Brain className="w-4 h-4" />;
            case 'Security': return <Shield className="w-4 h-4" />;
            case 'Mobile': return <Layout className="w-4 h-4" />;
            case 'Data': return <Cpu className="w-4 h-4" />;
            default: return <Code className="w-4 h-4" />;
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative h-full perspective-1000"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
        >
            <div className="relative flex flex-col glass-card border-white/5 overflow-hidden h-full bg-dark/40" style={{ transform: "translateZ(50px)" }}>
                {/* Image Section */}
                <div className="relative aspect-video overflow-hidden">
                    <img
                        src={`https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800`}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 blur-sm group-hover:blur-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${project.status === 'Completed'
                            ? 'bg-green-500/20 text-green-400 border-green-500/30'
                            : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                            }`}>
                            {project.status}
                        </span>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary-light border border-primary/30 backdrop-blur-md">
                                {project.type}
                            </span>
                        </div>
                    </div>

                    {/* Category Icon */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-dark/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-primary">
                        {getCategoryIcon(project.category)}
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow relative">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                            {project.title}
                        </h3>
                    </div>

                    <p className="text-sm text-gray-400 mb-6 line-clamp-2 leading-relaxed h-10">
                        {project.shortDescription}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.slice(0, 3).map(tech => (
                            <span key={tech} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-400">
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex items-center justify-between gap-4">
                        <div className="flex gap-3">
                            <a href={project.github} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/50 transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href={project.demo} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-secondary/50 transition-all">
                                <ExternalLink className="w-5 h-5" />
                            </a>
                        </div>
                        <button
                            onClick={() => onOpenDetails(project)}
                            className="flex items-center gap-2 text-xs font-bold text-primary hover:text-primary-light transition-colors group/btn"
                        >
                            Details
                            <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Overly on Hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
        </motion.div>
    );
};

export default ProjectCard;
