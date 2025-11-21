import React from 'react';

const About = () => {
    return (
        <div className="container section">
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 className="text-4xl font-bold mb-8 text-center">About Tulsi Marketing</h1>

                <div className="card mb-8">
                    <h2 className="text-2xl font-bold mb-4">Our Story</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Founded in 2020, Tulsi Marketing began with a simple mission: to help businesses navigate the complex digital landscape.
                        What started as a small team of passionate marketers has grown into a full-service agency trusted by brands worldwide.
                    </p>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        We believe in the power of storytelling and data. By combining these two elements, we create campaigns that not only look good
                        but also perform exceptionally well.
                    </p>
                </div>

                <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">Our Mission</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            To empower businesses with innovative marketing solutions that drive sustainable growth and foster meaningful connections.
                        </p>
                    </div>
                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">Our Vision</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            To be the leading marketing partner for forward-thinking companies, known for our integrity, creativity, and results.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
