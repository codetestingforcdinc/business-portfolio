import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid rgba(255, 255, 255, 0.05)', padding: '4rem 0 2rem' }}>
            <div className="container">
                <div className="grid grid-cols-1" style={{ gap: '3rem' }}>
                    {/* Brand & Description */}
                    <div style={{ gridColumn: 'span 1' }}>
                        <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--accent-primary)' }}>Tulsi Marketing</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '300px' }}>
                            Elevating brands through innovative marketing strategies and digital excellence. Your partner in growth.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" style={{ color: 'var(--text-secondary)' }}><Facebook size={20} /></a>
                            <a href="#" style={{ color: 'var(--text-secondary)' }}><Twitter size={20} /></a>
                            <a href="#" style={{ color: 'var(--text-secondary)' }}><Instagram size={20} /></a>
                            <a href="#" style={{ color: 'var(--text-secondary)' }}><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold mb-4">Quick Links</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link></li>
                            <li><Link to="/about" style={{ color: 'var(--text-secondary)' }}>About Us</Link></li>
                            <li><Link to="/services" style={{ color: 'var(--text-secondary)' }}>Services</Link></li>
                            <li><Link to="/contact" style={{ color: 'var(--text-secondary)' }}>Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold mb-4">Contact Us</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                                <Mail size={18} />
                                <span>info@tulsimarketing.com</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                                <Phone size={18} />
                                <span>+91 0000000000</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                                <MapPin size={18} />
                                <span>XX STREET, YY MAIN ROAD0<br />BANGALORE-560005</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    marginTop: '3rem',
                    paddingTop: '2rem',
                    borderTop: '1px solid var(--border-color)',
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                    fontSize: '0.875rem'
                }}>
                    &copy; {new Date().getFullYear()} Tulsi Marketing. All rights reserved.
                </div>
            </div>
            <style>{`
        @media (min-width: 768px) {
          .grid-cols-1 { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
