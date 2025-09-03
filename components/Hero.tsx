
import React from 'react';

const MetricCard: React.FC<{ icon: string; value: string; label: string }> = ({ icon, value, label }) => (
    <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className={`fas ${icon} text-white text-xl`}></i>
        </div>
        <div className="text-5xl font-extrabold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text mb-1">{value}</div>
        <p className="text-sm text-gray-400">{label}</p>
    </div>
);

const Hero: React.FC = () => {
    return (
        <section className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-dark-blue to-navy-blue bg-[radial-gradient(circle_at_25%_25%,_rgba(245,158,11,0.1)_0%,_transparent_50%),_radial-gradient(circle_at_75%_75%,_rgba(234,88,12,0.1)_0%,_transparent_50%)]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-lg text-yellow-400 mb-4 font-medium">Welcome to Yetabay Pictures</p>
                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight font-display">
                            <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Pumulo Mumbuna</span>
                        </h1>
                        <p className="text-2xl text-gray-300 mb-4">Co-Founder & Managing Director</p>
                        <p className="text-xl text-yellow-400 mb-6">Transforming Africa Through Media & Innovation</p>
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl">
                            Empowering women and youth across Africa through strategic media production, business development, and community partnerships. Creating sustainable economic opportunities through authentic African storytelling.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <a href="#about" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary-gold to-primary-orange rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30">
                                <i className="fas fa-rocket"></i>
                                Explore Our Mission
                            </a>
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-primary-gold bg-transparent border-2 border-primary-gold rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white">
                                <i className="fas fa-envelope"></i>
                                Get In Touch
                            </a>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-8">
                            <MetricCard icon="fa-users" value="500+" label="Youth Empowered" />
                            <MetricCard icon="fa-film" value="15+" label="Productions" />
                            <MetricCard icon="fa-globe-africa" value="8+" label="Countries Reached" />
                        </div>
                    </div>
                    
                    <div className="text-center lg:text-right">
                        <div className="relative inline-block">
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-30"></div>
                            <img src="https://page.gensparksite.com/v1/base64_upload/2bfce6992196b86edfb3ae6e4f947af1" 
                                 alt="Pumulo Mumbuna" 
                                 className="relative w-full max-w-lg h-auto rounded-2xl shadow-2xl border-4 border-yellow-400/30 transition-all duration-400 ease-in-out hover:scale-105" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
