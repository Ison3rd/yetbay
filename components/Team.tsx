
import React from 'react';

const TeamSkillCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-2xl border border-primary-gold/10 transition-all duration-400 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-gold/20">
        <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-4">
            <i className={`fas ${icon} text-white`}></i>
        </div>
        <h4 className="text-xl font-semibold mb-2 text-white">{title}</h4>
        <p className="text-gray-400 text-sm">{description}</p>
    </div>
);

const TeamStat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="text-center">
        <div className="text-3xl font-bold text-yellow-400 mb-2">{value}</div>
        <div className="text-sm text-gray-400">{label}</div>
    </div>
);

const Team: React.FC = () => {
    return (
        <section className="py-20 bg-dark-blue/80 backdrop-blur-2xl">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-display">
                        Meet Our <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Team</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        The passionate professionals behind Yetabay Pictures, dedicated to transforming communities through media excellence
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display">Our Collaborative Team</h3>
                        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                            At Yetabay Pictures, we believe in the power of collaborative creativity. Our diverse team of talented professionals brings together expertise in media production, community development, business strategy, and cultural preservation to create impactful content that resonates across Africa.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6">
                            <TeamSkillCard icon="fa-video" title="Production Team" description="Expert filmmakers & content creators" />
                            <TeamSkillCard icon="fa-users" title="Community Team" description="Outreach & engagement specialists" />
                            <TeamSkillCard icon="fa-chart-line" title="Strategy Team" description="Business development & partnerships" />
                            <TeamSkillCard icon="fa-palette" title="Creative Team" description="Design & artistic direction" />
                        </div>

                        <div className="mt-8">
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-gradient-to-r from-primary-gold to-primary-orange rounded-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30">
                                <i className="fas fa-envelope"></i>
                                Join Our Team
                            </a>
                        </div>
                    </div>

                    <div className="text-center">
                        <div className="relative inline-block mb-8">
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-30"></div>
                            <img src="https://page.gensparksite.com/v1/base64_upload/d7702a6e19686070bb89c812afb67596" 
                                 alt="Yetabay Pictures Team" 
                                 className="relative w-full h-[400px] object-cover rounded-2xl shadow-2xl border-4 border-yellow-400/30 transition-all duration-400 ease-in-out hover:scale-105" />
                        </div>
                        <div className="relative bg-gray-800/50 p-8 rounded-2xl backdrop-filter backdrop-blur-lg border border-yellow-400/20">
                            <h4 className="text-2xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text mb-6 font-display">Team Excellence</h4>
                            <div className="grid grid-cols-2 gap-6 mb-6">
                                <TeamStat value="20+" label="Creative Professionals" />
                                <TeamStat value="50+" label="Projects Completed" />
                                <TeamStat value="5+" label="Countries Served" />
                                <TeamStat value="100%" label="Client Satisfaction" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team;
