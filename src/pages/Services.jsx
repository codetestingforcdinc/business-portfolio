import React from 'react';
import { Search, Share2, PenTool, Mail, Monitor, BarChart2 } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: <Search size={32} />,
            title: 'SEO Optimization',
            description: 'Improve your visibility on search engines and drive organic traffic to your website.'
        },
        {
            icon: <Share2 size={32} />,
            title: 'Social Media Marketing',
            description: 'Engage with your audience on platforms like Instagram, LinkedIn, and Twitter.'
        },
        {
            icon: <PenTool size={32} />,
            title: 'Content Strategy',
            description: 'Create compelling content that resonates with your target audience and builds authority.'
        },
        {
            icon: <Mail size={32} />,
            title: 'Email Marketing',
            description: 'Nurture leads and retain customers with personalized email campaigns.'
        },
        {
            icon: <Monitor size={32} />,
            title: 'Web Design & Dev',
            description: 'Build fast, responsive, and user-friendly websites that convert visitors into customers.'
        },
        {
            icon: <BarChart2 size={32} />,
            title: 'Analytics & Reporting',
            description: 'Track performance and gain actionable insights to optimize your marketing efforts.'
        }
    ];

    return (
        <div className="container section">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-4">Our Services</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Comprehensive marketing solutions tailored to your business needs.
                </p>
            </div>

            <div className="grid grid-cols-3">
                {services.map((service, index) => (
                    <div key={index} className="card">
                        <div style={{
                            display: 'inline-flex',
                            padding: '1rem',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(37, 99, 235, 0.1)',
                            color: 'var(--accent-primary)',
                            marginBottom: '1.5rem'
                        }}>
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
