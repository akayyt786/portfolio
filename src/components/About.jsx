import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Code } from 'lucide-react';
import aboutImage from '../assets/about-image.jpg';

const About = () => {
    const stats = [
        { icon: <Award className="text-accent" size={24} />, value: '50+', label: 'Projects Completed' },
        { icon: <Users className="text-accent" size={24} />, value: '20+', label: 'Happy Clients' },
        { icon: <Clock className="text-accent" size={24} />, value: '5+', label: 'Years Experience' },
    ];

    return (
        <section id="about" className="py-20 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative group"
                    >
                        <div
                            className="w-full h-auto overflow-hidden rounded-3xl bg-accent/20 transition-all duration-500 group-hover:[mask-image:none] group-hover:[-webkit-mask-image:none]"
                            style={{
                                maskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)',
                                WebkitMaskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)'
                            }}
                        >
                            <img
                                src={aboutImage}
                                alt="About Arman"
                                className="w-full h-auto object-contain grayscale contrast-125 mix-blend-normal transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:grayscale-0 group-hover:contrast-100"
                            />
                            <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay pointer-events-none"></div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <h2 className="text-4xl font-bold">About Me</h2>
                            <div className="w-20 h-1 bg-accent rounded-full" />
                            <p className="text-gray-400 leading-relaxed text-lg">
                                I am a Graphic and Web Design student with hands-on experience in AI tools, automation, and modern UI development. I specialize in building efficient and clean digital experiences.
                            </p>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                My technical expertise spans Python, C++, and modern web frameworks like React and Next.js. I am currently seeking internships and job opportunities to apply my skills in a professional environment.
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                { icon: <Award className="text-accent" size={24} />, value: '6+', label: 'Projects Completed' },
                                { icon: <Users className="text-accent" size={24} />, value: '100%', label: 'Satisfaction' },
                                { icon: <Clock className="text-accent" size={24} />, value: 'Open To', label: 'Work & Internships' },
                            ].map((stat, index) => (
                                <div key={index} className="bg-primary/50 p-6 rounded-xl border border-gray-800 hover:border-accent/50 transition-colors">
                                    <div className="mb-3">{stat.icon}</div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Skills Tags */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-medium text-white">Technical Skills</h3>
                            <div className="flex flex-wrap gap-3">
                                {['Python', 'C++', 'React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'PyQt6', 'Firebase', 'Git', 'AI Tools'].map((skill) => (
                                    <span key={skill} className="px-4 py-2 bg-gray-900 text-gray-300 rounded-lg text-sm border border-gray-800 hover:border-accent transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
