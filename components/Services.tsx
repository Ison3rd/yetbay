
import React from 'react';

const servicesData = [
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/2bf0305110b5ff4364a7e6c9e3fbb1d6",
        title: "Professional Photography",
        description: "Expert photography services capturing the essence of African culture and business achievements with state-of-the-art equipment.",
        points: ["Corporate & Executive Photography", "Event Documentation", "Commercial Product Photography", "Cultural Heritage Documentation"],
        highlight: { icon: "fas fa-camera", text: "Over 200 professional shoots completed across multiple industries and cultural events" }
    },
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/4cf1fe9db6f14e865408b2ae49c63db7",
        title: "Movie Production",
        description: "Creating powerful visual narratives that amplify community voices and drive social change through authentic storytelling.",
        points: ["Feature Films & Documentaries", "Cultural Productions", "Commercial Content", "Full Post-Production Services"],
        highlight: { icon: "fas fa-trophy", text: "Flagship feature film \"My Kuomboka Wish\" successfully premiered with community impact" }
    },
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/a7eba19e6a9e0c91cc123346e732216a",
        title: "Geo-Photography",
        description: "Cutting-edge aerial photography and videography with geographical documentation capabilities.",
        points: ["Aerial Photography & Video", "Geographical Mapping", "Real Estate Documentation"],
        highlight: { icon: "fas fa-drone", text: "Advanced drone technology with certified pilots for professional aerial documentation" }
    },
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/efaa57dfbf960ca60756cc4c88335860",
        title: "Community Development",
        description: "Implementing sustainable programs that empower women and youth through skills development.",
        points: ["Skills Training Programs", "Mentorship Initiatives", "Economic Empowerment"],
        highlight: { icon: "fas fa-heart", text: "Successfully empowered 500+ youth and women across 8 countries with measurable impact" }
    },
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/e1c238f325000c15220bd500ec7dfafb",
        title: "Strategic Partnerships",
        description: "Facilitating meaningful collaborations to maximize impact and create sustainable solutions with proven commercial value.",
        points: ["NGO Collaborations", "Corporate Partnerships", "Government Relations", "Film Distribution Networks"],
        highlight: { icon: "fas fa-star", text: "Proven track record with successful feature film productions and cultural partnerships" }
    },
    {
        imgSrc: "https://page.gensparksite.com/v1/base64_upload/52eaf76440f9fb210872b674614411c1",
        title: "Business Consultation",
        description: "Strategic business guidance and intelligence consulting for sustainable growth and development.",
        points: ["Business Strategy Development", "Market Analysis & Intelligence", "Organizational Development"],
        highlight: { icon: "fas fa-book", text: "Published author on Business Intelligence with practical frameworks for African markets" }
    }
];

interface ServiceCardProps {
    imgSrc: string;
    title: string;
    description: string;
    points: string[];
    highlight: { icon: string; text: string; };
}

const ServiceCard: React.FC<ServiceCardProps> = ({ imgSrc, title, description, points, highlight }) => (
    <div className="bg-gray-800/50 rounded-2xl overflow-hidden backdrop-blur-2xl border border-primary-gold/10 transition-all duration-400 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-primary-gold/20 hover:border-primary-gold/30">
        <img src={imgSrc} alt={title} className="w-full h-52 object-cover" />
        <div className="p-8">
            <h3 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">{title}</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
            <ul className="text-sm text-gray-400 space-y-2 mb-4">
                {points.map((point, index) => (
                    <li key={index}><i className="fas fa-check text-yellow-400 mr-2"></i>{point}</li>
                ))}
            </ul>
            <div className="mt-4 p-3 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
                <p className="text-yellow-400 text-sm font-semibold">
                    <i className={`${highlight.icon} mr-2`}></i>{highlight.text}
                </p>
            </div>
        </div>
    </div>
);

const Services: React.FC = () => {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-display">
                        Our <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Services</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Comprehensive solutions for media production, community development, and strategic partnerships
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
