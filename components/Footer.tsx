
import React from 'react';

const FooterSocialLink: React.FC<{ href: string; icon: string }> = ({ href, icon }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-primary-gold/10 border border-primary-gold/20 rounded-xl flex items-center justify-center text-slate-300 transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-gold/30">
        <i className={`fas ${icon}`}></i>
    </a>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center">
                    <div className="flex items-center justify-center mb-6">
                        <img src="https://page.gensparksite.com/v1/base64_upload/9d80ad2e1782956d57663683dd0197ec" alt="Yetabay Pictures Logo" className="w-16 h-16 mr-4" />
                        <div>
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display">Pumulo Mumbuna</h3>
                            <p className="text-gray-400">Co-Founder & Managing Director</p>
                        </div>
                    </div>
                    <p className="text-xl text-yellow-400 mb-4">Yetabay Pictures</p>
                    <p className="text-gray-400 mb-2">Established May 20th, 2020</p>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        Empowering communities across Africa through strategic media production, business development, and meaningful partnerships.
                    </p>
                    
                    <div className="flex justify-center space-x-4 mb-8">
                        <FooterSocialLink href="mailto:yetabaypicturesinc@gmail.com" icon="fa-envelope" />
                        <FooterSocialLink href="tel:+260962557775" icon="fa-phone" />
                        <a href="#" className="w-12 h-12 bg-primary-gold/10 border border-primary-gold/20 rounded-xl flex items-center justify-center text-slate-300 transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-gold/30"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="w-12 h-12 bg-primary-gold/10 border border-primary-gold/20 rounded-xl flex items-center justify-center text-slate-300 transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-gold/30"><i className="fab fa-linkedin-in"></i></a>
                    </div>

                    <div className="border-t border-gray-700 pt-8">
                        <p className="text-gray-500">
                            © {new Date().getFullYear()} Pumulo Mumbuna | Yetabay Pictures. All rights reserved. 
                            <span className="block sm:inline mt-2 sm:mt-0 sm:ml-2 font-semibold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Transforming Communities Through Media & Innovation</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
