import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'LAURA SMITH',
            role: 'UI Designer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop',
            quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
        },
        {
            name: 'JOHN SMITH',
            role: 'Developer',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
            quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        },
        {
            name: 'SARA SMITH',
            role: 'Product Manager',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
            quote: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        },
    ];

    return (
        <section className="py-20 text-center relative overflow-hidden">
            <div className="container mx-auto px-8">
                <div className="mb-16">
                    <h2 className="text-4xl font-bold text-white uppercase tracking-widest">
                        WHAT<br />
                        <span className="text-sm font-normal text-gray-400 lowercase tracking-normal">users think.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-300 border-2 border-transparent hover:border-accent">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-4">{testimonial.name}</h3>
                            <div className="w-8 h-0.5 bg-gray-800 mb-4" />
                            <p className="text-[10px] text-gray-500 leading-relaxed max-w-[200px]">
                                {testimonial.quote}
                            </p>
                            <div className="mt-4 text-accent">
                                <Quote size={12} className="fill-current" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <div className="flex justify-center gap-8 mt-12">
                    <button className="text-gray-600 hover:text-white transition-colors">&larr;</button>
                    <button className="text-gray-600 hover:text-white transition-colors">&rarr;</button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
