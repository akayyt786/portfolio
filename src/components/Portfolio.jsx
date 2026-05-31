import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: 'FuelABC – Modern Landing Page',
            category: 'Web Development',
            image: '/fuel-abc.png',
            tags: ['React 19', 'TypeScript', 'Vite'],
            link: 'https://fuelabc-opal.vercel.app'
        },
        {
            title: 'Bharat Finds – AI Product Discovery',
            category: 'AI & Web App',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2340&auto=format&fit=crop',
            tags: ['Next.js 15', 'Firebase', 'AI'],
            link: 'https://bharat-finds.vercel.app'
        },
        {
            title: 'File Organiser Tool',
            category: 'Automation',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2340&auto=format&fit=crop',
            tags: ['Python', 'Automation'],
            link: 'https://github.com/akayyt786/File_organiser'
        },
        {
            title: 'YouTube Playlist Downloader',
            category: 'Desktop App',
            image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2274&auto=format&fit=crop',
            tags: ['Python', 'PyQt6', 'GUI'],
            link: '#'
        },
        {
            title: 'Nothing Inspired Music Player',
            category: 'Web Design',
            image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2340&auto=format&fit=crop',
            tags: ['HTML', 'CSS', 'JavaScript'],
            link: 'https://github.com/akayyt786/nothing-app-player'
        },
        {
            title: 'Work Automation Extension',
            category: 'Browser Extension',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2340&auto=format&fit=crop',
            tags: ['JavaScript', 'Chrome API'],
            link: 'https://github.com/akayyt786/workautomation-finder'
        },
    ];

    return (
        <section id="portfolio" className="py-20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-bold"
                        >
                            Selected Work
                        </motion.h2>
                        <div className="w-20 h-1 bg-accent rounded-full" />
                    </div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="px-6 py-2 border border-gray-700 rounded-full hover:bg-accent hover:border-accent transition-all text-sm font-medium"
                    >
                        View All Projects
                    </motion.button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden cursor-pointer"
                        >
                            {/* Image */}
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-accent text-sm font-medium mb-2 block">{project.category}</span>
                                    <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                                    <div className="flex gap-2 mb-4">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs text-gray-300 bg-white/10 px-2 py-1 rounded backdrop-blur-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-3">
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 bg-white text-black rounded-full hover:bg-accent hover:text-white transition-colors">
                                            <ExternalLink size={18} />
                                        </a>
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/50 text-white rounded-full hover:bg-accent transition-colors backdrop-blur-sm">
                                            <Github size={18} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
