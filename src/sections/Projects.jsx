import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { Filter, Search } from 'lucide-react';

const Categories = ['All', 'AI', 'Security', 'Mobile', 'Data'];

const Projects = ({ onOpenDetails }) => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = projects.filter(project => {
        const matchesCategory = activeFilter === 'All' || project.category === activeFilter;
        const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                    <div className="flex-1">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-black mb-6"
                        >
                            Professional <span className="neon-text">Showcase</span>
                        </motion.h2>
                        <p className="text-gray-400 max-w-xl text-lg">
                            An curated selection of my work in AI, Cybersecurity, and Software Engineering.
                            Pushing the boundaries of what's possible with technology.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-11 pr-6 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/50 transition-all w-full lg:w-80"
                            />
                        </div>

                        {/* Filtering */}
                        <div className="flex flex-wrap gap-2">
                            {Categories.map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-6 py-2 rounded-xl text-xs font-bold transition-all border ${activeFilter === filter
                                        ? 'bg-primary border-primary text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                                        : 'bg-white/5 border-white/10 text-gray-500 hover:border-primary/50 hover:text-white'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onOpenDetails={onOpenDetails}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-24 text-center glass rounded-3xl border-dashed border-white/10"
                    >
                        <Filter className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No matching projects found. Try a different filter or search term.</p>
                        <button
                            onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
                            className="mt-4 text-primary font-bold hover:underline"
                        >
                            Reset All Filters
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Projects;
