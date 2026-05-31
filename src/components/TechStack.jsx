import React from 'react';
import { motion } from 'framer-motion';

const TechItem = ({ name, category, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        className="group relative p-4 border border-gray-800 bg-gray-900/50 hover:border-accent transition-colors overflow-hidden"
    >
        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 block">{category}</span>
        <h3 className="text-white font-bold text-lg group-hover:text-accent transition-colors">{name}</h3>
    </motion.div>
);

const TechStack = () => {
    const coreSkills = [
        { name: 'C++', category: 'Language' },
        { name: 'Python', category: 'Language' },
        { name: 'HTML', category: 'Language' },
        { name: 'CSS', category: 'Language' },
        { name: 'PHP', category: 'Backend' },
        { name: 'Firebase', category: 'Backend' },
        { name: 'AI', category: 'Tech' },
    ];

    const technologiesUsed = [
        { name: 'React 19', category: 'Frontend' },
        { name: 'Next.js 15', category: 'Framework' },
        { name: 'TailwindCSS', category: 'Styling' },
        { name: 'Framer Motion', category: 'Animation' },
        { name: 'Three.js', category: '3D' },
        { name: 'Automation', category: 'Scripting' },
        { name: 'GSAP', category: 'Animation' },
        { name: 'Vite', category: 'Build Tool' },
        { name: 'TypeScript', category: 'Language' },
    ];

    return (
        <div className="mt-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                    TECH <span className="text-base font-normal text-gray-400 ml-2">Stack.</span>
                </h2>
                <p className="text-gray-500 text-xs tracking-widest uppercase max-w-xs text-right hidden md:block">
                    Tools & Technologies I use to bring ideas to life.
                </p>
            </div>

            {/* Core Skills Section */}
            <div className="mb-8">
                <h3 className="text-white text-sm font-bold tracking-widest uppercase mb-4 opacity-70">Core Skills</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {coreSkills.map((tech, index) => (
                        <TechItem key={tech.name} {...tech} index={index} />
                    ))}
                </div>
            </div>

            {/* Technologies Used Section */}
            <div>
                <h3 className="text-white text-sm font-bold tracking-widest uppercase mb-4 opacity-70">Technologies Used</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {technologiesUsed.map((tech, index) => (
                        <TechItem key={tech.name} {...tech} index={index + coreSkills.length} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TechStack;
