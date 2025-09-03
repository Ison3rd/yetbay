
import React from 'react';

interface HeaderProps {
    activeSection: string;
    isScrolled: boolean;
}

const NavItem: React.FC<{ href: string; label: string; active: boolean }> = ({ href, label, active }) => (
    <a href={href} className={`relative inline-block px-5 py-3 text-slate-300 font-medium transition-all duration-300 ease-in-out rounded-lg hover:text-primary-gold hover:-translate-y-0.5 ${active ? 'text-primary-gold' : ''}`}>
        {label}
        <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-primary-gold to-primary-orange transition-all duration-300 ease-in-out ${active ? 'w-4/5' : 'w-0'}`} />
    </a>
);

const Header: React.FC<HeaderProps> = ({ activeSection, isScrolled }) => {
    const navLinks = ['Home', 'About', 'Services', 'Portfolio', 'Publications', 'Team', 'Contact'];

    return (
        <nav className={`fixed top-0 w-full z-[1000] transition-all duration-300 ease-in-out bg-opacity-95 backdrop-blur-xl border-b border-primary-gold/20 ${isScrolled ? 'bg-dark-blue/95 shadow-2xl' : 'bg-dark-blue/80'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="#home" className="flex items-center">
                        <img src="https://page.gensparksite.com/v1/base64_upload/9d80ad2e1782956d57663683dd0197ec" alt="Yetabay Pictures Logo" className="w-14 h-14 object-contain mr-4 animate-float" />
                        <div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display">Pumulo Mumbuna</h1>
                            <p className="text-sm text-gray-400">Co-Founder & Managing Director</p>
                        </div>
                    </a>
                    <div className="hidden md:flex items-center space-x-2">
                        {navLinks.map(link => (
                            <NavItem key={link} href={`#${link.toLowerCase()}`} label={link} active={activeSection === link.toLowerCase()} />
                        ))}
                        <a href="#contact" className="ml-4 inline-flex items-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary-gold to-primary-orange rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30">
                            <i className="fas fa-handshake"></i>
                            Partner With Us
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
