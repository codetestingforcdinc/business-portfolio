import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart, Globe, Users, Zap, TrendingUp, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="section" style={{
                minHeight: '90vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}>
                <div className="container">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        style={{ maxWidth: '900px', margin: '0 auto' }}
                    >
                        <motion.div variants={itemVariants} style={{ marginBottom: '1.5rem' }}>
                            <span style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '9999px',
                                background: 'rgba(0, 243, 255, 0.1)',
                                color: 'var(--accent-primary)',
                                border: '1px solid rgba(0, 243, 255, 0.2)',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                letterSpacing: '0.05em'
                            }}>
                                NEXT GEN MARKETING
                            </span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-4xl mb-6">
                            Elevate Your Brand with <br />
                            <span className="text-accent">Digital Excellence</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-xl mb-10" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                            We craft data-driven strategies and immersive digital experiences that propel your business into the future.
                        </motion.p>

                        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                            <Link to="/contact" className="btn btn-primary">
                                Start Project <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <Link to="/services" className="btn btn-secondary">
                                Explore Services
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                            We combine creativity with analytics to deliver results that matter.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-3">
                        {[
                            { icon: <BarChart size={32} />, title: 'Data-Driven', desc: 'Decisions based on real-time analytics and insights.' },
                            { icon: <Globe size={32} />, title: 'Global Reach', desc: 'Strategies that transcend borders and cultures.' },
                            { icon: <Users size={32} />, title: 'User Centric', desc: 'Experiences designed for maximum engagement.' },
                            { icon: <Zap size={32} />, title: 'Fast Execution', desc: 'Rapid deployment without compromising quality.' },
                            { icon: <TrendingUp size={32} />, title: 'Scalable Growth', desc: 'Solutions that grow with your business.' },
                            { icon: <Award size={32} />, title: 'Award Winning', desc: 'Recognized for excellence in digital marketing.' }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                className="card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div style={{
                                    display: 'inline-flex',
                                    padding: '1rem',
                                    borderRadius: '1rem',
                                    background: 'linear-gradient(135deg, rgba(0, 243, 255, 0.1), rgba(112, 0, 255, 0.1))',
                                    color: 'var(--accent-primary)',
                                    marginBottom: '1.5rem',
                                    border: '1px solid rgba(255, 255, 255, 0.1)'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container">
                    <motion.div
                        className="card text-center"
                        style={{
                            background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.8), rgba(10, 10, 10, 0.9))',
                            padding: '4rem 2rem',
                            border: '1px solid var(--accent-primary)'
                        }}
                        initial={{ scale: 0.95, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-6">Ready to <span className="text-accent">Scale?</span></h2>
                        <p className="mb-8 text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
                            Join hundreds of successful brands that have transformed their digital presence with Tulsi Marketing.
                        </p>
                        <Link to="/contact" className="btn btn-primary">
                            Get Started Now
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
