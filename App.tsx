
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Publications from './components/Publications';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);

    const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.pageYOffset;
            
            setIsScrolled(scrollY > 100);

            let current = 'home';
            Object.keys(sectionRefs.current).forEach(key => {
                const section = sectionRefs.current[key];
                if (section && scrollY >= section.offsetTop - 150) {
                    current = key;
                }
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    
    const sections: { id: string, component: React.ReactNode }[] = [
        { id: 'home', component: <Hero /> },
        { id: 'about', component: <About /> },
        { id: 'services', component: <Services /> },
        { id: 'portfolio', component: <Portfolio /> },
        { id: 'publications', component: <Publications /> },
        { id: 'team', component: <Team /> },
        { id: 'contact', component: <Contact /> },
    ];

    return (
        <div className="bg-dark-blue font-sans">
            <Header activeSection={activeSection} isScrolled={isScrolled} />
            <main>
                {sections.map(section => (
                    // FIX: The ref callback was implicitly returning a value, which is not allowed.
                    // Wrapped the assignment in curly braces to make it a statement block, ensuring a void return type.
                    <div key={section.id} id={section.id} ref={el => { sectionRefs.current[section.id] = el; }}>
                        {section.component}
                    </div>
                ))}
            </main>
            <Footer />
        </div>
    );
};

export default App;
