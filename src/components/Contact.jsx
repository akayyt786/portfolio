import React from 'react';
import heroImage from '../assets/hero-latest.jpg';

const Contact = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Form */}
                    <div className="space-y-8 order-2 md:order-1">
                        <div className="text-left">
                            <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-widest mb-4">
                                GET IN TOUCH<br />
                                <span className="text-lg md:text-xl font-normal text-gray-300 lowercase tracking-normal block mt-2">Let's build something amazing</span>
                            </h2>
                            <p className="text-sm text-gray-400 mt-4 max-w-md mr-auto leading-relaxed">
                                Feel free to reach out for collaborations or just a friendly hello.
                                <br />
                                <span className="text-accent font-bold mt-2 block text-base">akaykatia9@gmail.com</span>
                            </p>
                        </div>

                        <form className="space-y-6 max-w-md mr-auto">
                            <div>
                                <input
                                    type="text"
                                    placeholder="NAME"
                                    className="w-full bg-white/5 border border-gray-700 p-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest rounded-lg"
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="MAIL"
                                    className="w-full bg-white/5 border border-gray-700 p-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest rounded-lg"
                                />
                            </div>
                            <div>
                                <textarea
                                    rows="4"
                                    placeholder="MESSAGE"
                                    className="w-full bg-white/5 border border-gray-700 p-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest resize-none rounded-lg"
                                />
                            </div>

                            <div className="flex justify-start">
                                <button className="bg-accent hover:bg-accent-hover text-white text-sm font-bold px-10 py-4 uppercase tracking-widest transition-all hover:scale-105 rounded-lg shadow-lg shadow-accent/20">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Column: Image */}
                    <div className="relative group order-1 md:order-2">
                        <div
                            className="w-full h-[500px] overflow-hidden rounded-3xl bg-accent/20 transition-all duration-500 group-hover:[mask-image:none] group-hover:[-webkit-mask-image:none]"
                            style={{
                                maskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)',
                                WebkitMaskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)'
                            }}
                        >
                            <img
                                src={heroImage}
                                alt="Contact"
                                className="w-full h-full object-cover object-top grayscale contrast-125 mix-blend-normal transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:grayscale-0 group-hover:contrast-100"
                            />
                            <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
