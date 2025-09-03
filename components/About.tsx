
import React from 'react';

const CoreValue: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
    <div className="flex items-center">
        <i className={`fas ${icon} text-yellow-400 mr-4 text-xl`}></i>
        <span className="text-gray-300 font-semibold">{text}</span>
    </div>
);

const About: React.FC = () => {
    return (
        <section className="py-20 bg-dark-blue/80 backdrop-blur-2xl">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-8">
                            <i className="fas fa-heart text-white text-2xl"></i>
                        </div>
                        <h2 className="text-4xl lg:text-6xl font-bold mb-8 font-display">
                            About <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Our Vision</span>
                        </h2>
                        <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                            Since establishing Yetabay Pictures on May 20th, 2020, in Mongu, Western Province, Zambia, we have been dedicated to creating collective differences and development at micro citizen levels that scale to broad and regional impact.
                        </p>
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                            Our work focuses on empowering women and youth through media production, business development, and strategic partnerships. We serve as accommodative and interactive partners to organizations seeking meaningful community impact across Zambia, Africa, and beyond.
                        </p>
                        
                        <div className="space-y-4">
                            <CoreValue icon="fa-star" text="Excellence in Media Production" />
                            <CoreValue icon="fa-hands-helping" text="Community Empowerment" />
                            <CoreValue icon="fa-globe-africa" text="African Storytelling" />
                            <CoreValue icon="fa-lightbulb" text="Innovation & Technology" />
                        </div>

                        <div className="mt-8">
                            <a href="#services" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary-gold to-primary-orange rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30">
                                <i className="fas fa-arrow-right"></i>
                                Explore Our Services
                            </a>
                        </div>
                    </div>
                    
                    <div className="text-center">
                        <div className="relative inline-block">
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-20"></div>
                            <div className="relative bg-gray-800/50 p-8 rounded-2xl backdrop-filter backdrop-blur-lg border border-yellow-400/20">
                                <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text mb-4 font-display">Leadership Excellence</h3>
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    As Co-Founder and Managing Director, Pumulo Mumbuna brings visionary leadership and strategic expertise to drive meaningful change across African communities through innovative media solutions.
                                </p>
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <div className="text-2xl font-bold text-yellow-400 mb-1">4+</div>
                                        <div className="text-sm text-gray-400">Years Leading</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-yellow-400 mb-1">100%</div>
                                        <div className="text-sm text-gray-400">Community Focused</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
