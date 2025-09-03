
import React from 'react';

const KeyPoint: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
    <div className="flex items-center">
        <i className={`fas ${icon} text-yellow-400 mr-4 text-xl`}></i>
        <span className="text-gray-300 font-semibold">{text}</span>
    </div>
);

const Publications: React.FC = () => {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-display">
                        Featured <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Publications</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Sharing knowledge and insights through published works that drive business intelligence and community development
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center">
                        <div className="relative inline-block">
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-30"></div>
                            <img src="https://page.gensparksite.com/v1/base64_upload/024b7e67d8e172d4e6eabd35bf5bed78" 
                                 alt="Business Intelligence Book" 
                                 className="relative w-full max-w-md h-auto rounded-2xl shadow-2xl transition-all duration-400 ease-in-out hover:scale-105" />
                        </div>
                    </div>
                    
                    <div>
                        <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-8">
                            <i className="fas fa-book text-white text-2xl"></i>
                        </div>
                        <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display">Business Intelligence</h3>
                        <p className="text-xl text-yellow-400 mb-4">by Pumulo Mumbuna</p>
                        <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                            A comprehensive guide to understanding and implementing business intelligence strategies for sustainable growth and development. This publication combines theoretical frameworks with practical applications specifically tailored for African business environments.
                        </p>
                        
                        <div className="space-y-4 mb-8">
                            <KeyPoint icon="fa-chart-line" text="Strategic Business Planning" />
                            <KeyPoint icon="fa-brain" text="Intelligence-Driven Decision Making" />
                            <KeyPoint icon="fa-users-cog" text="Community-Centered Business Models" />
                            <KeyPoint icon="fa-globe-africa" text="African Market Insights" />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary-gold to-primary-orange rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30">
                                <i className="fas fa-shopping-cart"></i>
                                Order Your Copy
                            </a>
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-primary-gold bg-transparent border-2 border-primary-gold rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white">
                                <i className="fas fa-info-circle"></i>
                                More Information
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Publications;
