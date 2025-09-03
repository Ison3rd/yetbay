
import React from 'react';

const Portfolio: React.FC = () => {
    return (
        <section className="py-20 bg-dark-blue/80 backdrop-blur-2xl">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-display">
                        Featured <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Productions</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Showcasing our impactful films and media productions that celebrate African culture and drive social change
                    </p>
                </div>

                <div className="bg-gradient-to-br from-primary-gold/10 to-primary-orange/5 border-2 border-primary-gold/30 rounded-2xl p-8 mb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                                    <i className="fas fa-crown text-white text-xl"></i>
                                </div>
                                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold">FLAGSHIP PRODUCTION</span>
                            </div>
                            <h3 className="text-4xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display mb-4">My Kuomboka Wish</h3>
                            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                                Our crown jewel production - a powerful feature film that demonstrates Yetabay Pictures' full-service production capabilities. This culturally rich drama explores themes of love, betrayal, and identity against the magnificent backdrop of Zambia's renowned Kuomboka ceremony.
                            </p>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-800/50 p-4 rounded-lg"><div className="text-yellow-400 font-bold text-xl mb-1">1,500+</div><div className="text-gray-400 text-sm">Community Members Reached</div></div>
                                <div className="bg-gray-800/50 p-4 rounded-lg"><div className="text-yellow-400 font-bold text-xl mb-1">100%</div><div className="text-gray-400 text-sm">Cultural Authenticity</div></div>
                            </div>
                        </div>
                        <div className="w-full h-72 md:h-80 rounded-xl overflow-hidden">
                            <video controls playsInline webkit-playsinline className="w-full h-full object-cover">
                                <source src="https://page.gensparksite.com/get_upload_url/dcdbade38d152685b9178019baf9251b71170528cdc68c6c24372b2cd4a72dc3/default/1c2dd9fd-ef39-435d-aee5-6c32f3cdcbfc" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-gray-800/50 rounded-2xl overflow-hidden backdrop-blur-2xl border border-primary-gold/10 transition-all duration-400 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-gold/20">
                        <img src="https://page.gensparksite.com/v1/base64_upload/2b1b934ece4b19b48316d1fffa6ee673" alt="My Kuomboka Wish Movie Poster" className="w-full h-72 object-cover" />
                        <div className="p-8">
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display mb-4">Official Movie Poster</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed">The official poster for "My Kuomboka Wish" - our flagship cultural production that celebrates the heritage of the Kuomboka ceremony while addressing contemporary social issues.</p>
                        </div>
                    </div>

                    <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-2xl border border-primary-gold/10 transition-all duration-400 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-gold/20">
                        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-6">
                            <i className="fas fa-handshake text-white text-xl"></i>
                        </div>
                        <h3 className="text-3xl font-bold bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display mb-4">Strategic Partnership Value</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">"My Kuomboka Wish" demonstrates our proven ability to deliver commercially viable, culturally authentic content that resonates with both local and international audiences.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
