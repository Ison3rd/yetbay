
import React, { useState } from 'react';

const ContactInfoItem: React.FC<{ icon: string; title: string; detail: string }> = ({ icon, title, detail }) => (
    <div className="flex items-center">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-6 shrink-0">
            <i className={`fas ${icon} text-white text-xl`}></i>
        </div>
        <div>
            <h4 className="text-xl font-semibold text-white mb-1">{title}</h4>
            <p className="text-yellow-400">{detail}</p>
        </div>
    </div>
);

const SocialLink: React.FC<{ href: string; icon: string }> = ({ href, icon }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-primary-gold/10 border border-primary-gold/20 rounded-xl flex items-center justify-center text-slate-300 transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-primary-gold hover:to-primary-orange hover:text-white hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary-gold/30">
        <i className={`fab ${icon}`}></i>
    </a>
);

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', organization: '', email: '', phone: '', interest: 'Partnership Interest Level', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('sending');

        const emailBody = `
            Partnership Inquiry from: ${formData.name}
            Organization: ${formData.organization || 'Not specified'}
            Email: ${formData.email}
            Phone: ${formData.phone || 'Not provided'}
            Interest: ${formData.interest}
            
            Message:
            ${formData.message}
        `;

        const mailtoLink = `mailto:yetabaypicturesinc@gmail.com?subject=Partnership Inquiry from ${formData.name}&body=${encodeURIComponent(emailBody)}`;

        setTimeout(() => {
            window.location.href = mailtoLink;
            setStatus('sent');
            setTimeout(() => {
                setStatus('idle');
                setFormData({ name: '', organization: '', email: '', phone: '', interest: 'Partnership Interest Level', message: '' });
            }, 3000);
        }, 1000);
    };

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-display">
                        Let's Create <span className="bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text">Impact Together</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">Ready to partner with us? Join our mission to empower women and youth through strategic media production and community development.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <div className="space-y-6 mb-12">
                            <ContactInfoItem icon="fa-envelope" title="Email Partnership" detail="yetabaypicturesinc@gmail.com" />
                            <ContactInfoItem icon="fa-phone" title="Direct Line" detail="+260962557775" />
                            <ContactInfoItem icon="fa-map-marker-alt" title="Headquarters" detail="Mongu, Western Province, Zambia" />
                            <ContactInfoItem icon="fa-calendar" title="Established" detail="May 20th, 2020" />
                        </div>
                        <div className="flex space-x-4">
                            <SocialLink href="#" icon="fa-facebook-f" />
                            <SocialLink href="#" icon="fa-twitter" />
                            <SocialLink href="#" icon="fa-linkedin-in" />
                            <SocialLink href="#" icon="fa-instagram" />
                            <SocialLink href="#" icon="fa-youtube" />
                        </div>
                    </div>

                    <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-2xl border border-primary-gold/10">
                        <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary-gold to-primary-orange text-transparent bg-clip-text font-display">Send Partnership Inquiry</h3>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" name="name" placeholder="Your Name" required value={formData.name} onChange={handleInputChange} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:border-yellow-400 focus:outline-none text-white transition-all duration-300" />
                                <input type="text" name="organization" placeholder="Organization" value={formData.organization} onChange={handleInputChange} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:border-yellow-400 focus:outline-none text-white transition-all duration-300" />
                            </div>
                            <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleInputChange} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:border-yellow-400 focus:outline-none text-white transition-all duration-300" />
                            <select name="interest" value={formData.interest} onChange={handleInputChange} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:border-yellow-400 focus:outline-none text-white transition-all duration-300">
                                <option>Partnership Interest Level</option><option>Photography Services</option><option>Video Production</option><option>Community Development Projects</option><option>Business Consultation</option>
                            </select>
                            <textarea name="message" placeholder="Tell us about your organization..." rows={5} required value={formData.message} onChange={handleInputChange} className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:border-yellow-400 focus:outline-none text-white resize-none transition-all duration-300"></textarea>
                            <button type="submit" disabled={status === 'sending' || status === 'sent'} className={`w-full text-lg p-4 font-semibold text-white rounded-xl transition-all duration-300 ease-in-out ${status === 'sent' ? 'bg-green-600' : 'bg-gradient-to-r from-primary-gold to-primary-orange hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-gold/30 disabled:opacity-50'}`}>
                                {status === 'idle' && <><i className="fas fa-paper-plane mr-2"></i> Send Partnership Inquiry</>}
                                {status === 'sending' && <><i className="fas fa-spinner fa-spin mr-2"></i> Sending...</>}
                                {status === 'sent' && <><i className="fas fa-check mr-2"></i> Email Client Opened!</>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
