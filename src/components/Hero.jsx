import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/hero-updated.jpg';
import MagnifyingText from './MagnifyingText';
import TextType from './TextType';

import TechStack from './TechStack';

const Hero = ({ setIsHeroHovered }) => {
    return (
        <section className="relative min-h-screen pt-20 md:pt-32 pb-20 overflow-hidden">
            <div className="container mx-auto px-8 relative">

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

                    {/* Left Column: Vertical Text & UI Heading */}
                    <div className="md:col-span-3 flex flex-col justify-between h-[500px] relative">


                        {/* UI Heading */}
                        <div className="mt-20">
                            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold text-white leading-none">
                                <MagnifyingText>AK</MagnifyingText><span className="text-accent transition-colors duration-500">.</span>
                            </h1>
                            <div className="mt-12 space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-xl text-white tracking-widest uppercase font-stranger"><MagnifyingText>I AM A</MagnifyingText></span>
                                </div>
                                <span className="text-xl text-gray-400 tracking-widest uppercase pl-3 font-stranger">
                                    <TextType
                                        text={["GRAPHIC DESIGNER", "WEB DEVELOPER", "AUTOMATION EXPERT"]}
                                        typingSpeed={100}
                                        deletingSpeed={50}
                                        loop={true}
                                        cursorCharacter="|"
                                    />
                                </span>
                            </div>
                        </div>

                        {/* Navigation Arrows (Decorative) */}
                        <div className="hidden md:flex gap-4 mt-auto">
                            <span className="text-gray-600">&larr;</span>
                        </div>
                    </div>

                    {/* Center Column: Image */}
                    <div className="md:col-span-5 relative flex justify-center">
                        {/* Purple Circle Background */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[550px] md:h-[550px] bg-accent rounded-full blur-3xl transition-colors duration-500" />

                        {/* Image */}
                        <div
                            className="relative z-10 w-full max-w-[350px] md:max-w-[450px] h-[400px] md:h-[500px] overflow-hidden rounded-3xl bg-accent/20 transition-colors duration-500"
                            onMouseEnter={() => setIsHeroHovered(true)}
                            onMouseLeave={() => setIsHeroHovered(false)}
                        >
                            {/* Applied grayscale and mix-blend-luminosity to tint it purple/dark */}
                            <img
                                src={heroImage}
                                alt="Hero"
                                className="w-full h-full object-cover grayscale contrast-125 mix-blend-normal transition-[transform,filter] duration-700 ease-out will-change-transform transform-gpu hover:scale-110 hover:grayscale-0 hover:contrast-100"
                            />
                            {/* Overlay to ensure it fits the dark theme better if the image is too bright */}
                            <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Right Column: Edition Box & CTA */}
                    <div className="md:col-span-4 flex flex-col justify-between h-[400px]">
                        {/* Edition Box */}
                        <div className="self-end border border-gray-700 p-4 w-32">
                            <span className="text-[10px] text-gray-400 block tracking-widest mb-1">GRADUATION</span>
                            <span className="text-xl font-bold text-white">2026</span>
                        </div>

                        {/* CTA Content */}
                        <div className="mt-auto space-y-6">
                            <h3 className="text-white text-sm font-bold tracking-widest uppercase leading-relaxed max-w-[200px]">
                                Design. Develop. Automate.
                            </h3>
                            <p className="text-[10px] text-gray-400 leading-relaxed max-w-[250px]">
                                Graphic and Web Design student with hands-on experience in AI tools, automation, and modern UI development.
                            </p>

                            <div className="flex items-center gap-6">
                                <button className="bg-accent hover:bg-accent-hover text-white text-xs font-bold px-6 py-3 uppercase tracking-wider transition-colors">
                                    My Work
                                </button>
                                <a href="#about" className="text-[10px] text-white font-bold tracking-widest uppercase hover:text-accent">
                                    About Me
                                </a>
                            </div>

                            {/* Navigation Arrows (Decorative Right) */}
                            <div className="hidden md:flex justify-end mt-8">
                                <span className="text-gray-600">&rarr;</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="mt-20 grid grid-cols-3 border-t border-gray-800 pt-8">
                    <div className="text-center md:text-left">
                        <h4 className="text-white font-bold text-lg">6+</h4>
                        <span className="text-[10px] text-gray-500 tracking-widest uppercase">Projects Completed</span>
                    </div>
                    <div className="text-center">
                        <h4 className="text-white font-bold text-lg">Open To</h4>
                        <span className="text-[10px] text-gray-500 tracking-widest uppercase">Work & Internships</span>
                    </div>
                    <div className="text-center md:text-right">
                        <h4 className="text-white font-bold text-lg">100%</h4>
                        <span className="text-[10px] text-gray-500 tracking-widest uppercase">Client Satisfaction</span>
                    </div>
                </div>

                {/* Accept New Challenges Section */}
                <div className="mt-32 text-center relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[100px] border border-gray-800 rounded-[100%] rotate-[-10deg]" />
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wider uppercase relative z-10">
                        <MagnifyingText>Accept</MagnifyingText><br />
                        <span className="text-gray-500"><MagnifyingText>New</MagnifyingText></span><br />
                        <MagnifyingText>Challenges</MagnifyingText>
                    </h2>
                    <div className="mt-8">
                        <span className="text-gray-600 text-2xl">&darr;</span>
                    </div>
                </div>

                <TechStack />

            </div>
        </section>
    );
};

export default Hero;
