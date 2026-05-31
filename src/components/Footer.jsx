import React from 'react';
import { Instagram, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-accent py-16 text-white">
            <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Column 1: About */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg tracking-widest">About</h3>
                        <ul className="space-y-2 text-[10px] font-medium tracking-wider opacity-80">
                            <li><a href="#" className="hover:opacity-100">History</a></li>
                            <li><a href="#" className="hover:opacity-100">Our Team</a></li>
                            <li><a href="#" className="hover:opacity-100">Mission Statement</a></li>
                            <li><a href="#" className="hover:opacity-100">Terms & Condition</a></li>
                            <li><a href="#" className="hover:opacity-100">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Column 2: What we do */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg tracking-widest">What we do</h3>
                        <ul className="space-y-2 text-[10px] font-medium tracking-wider opacity-80">
                            <li><a href="#" className="hover:opacity-100">News and stories</a></li>
                            <li><a href="#" className="hover:opacity-100">Publications</a></li>
                            <li><a href="#" className="hover:opacity-100">Take action</a></li>
                            <li><a href="#" className="hover:opacity-100">Recommendations</a></li>
                            <li><a href="#" className="hover:opacity-100">Help</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Newsletter & Social */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-bold text-lg tracking-widest mb-4">Sign Up To Receive<br /><span className="text-sm font-normal opacity-80">Our Newsletter</span></h3>
                            <div className="relative">
                                <input
                                    type="email"
                                    className="w-full bg-transparent border-b border-white/30 py-2 text-xs placeholder-white/50 focus:outline-none focus:border-white transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <a href="https://linkedin.com/in/arman-katia-b571a7288" target="_blank" rel="noopener noreferrer" className="bg-white text-accent p-2 rounded-full hover:bg-black hover:text-white transition-colors">
                                <Linkedin size={16} />
                            </a>
                            <a href="https://github.com/akayyt786" target="_blank" rel="noopener noreferrer" className="bg-white text-accent p-2 rounded-full hover:bg-black hover:text-white transition-colors">
                                <Github size={16} />
                            </a>
                            <a href="mailto:akaykatia9@gmail.com" className="bg-white text-accent p-2 rounded-full hover:bg-black hover:text-white transition-colors">
                                <Twitter size={16} /> {/* Using Twitter icon as generic contact/mail icon for now or replace with Mail if available */}
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
