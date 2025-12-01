import { Heart, Award, Clock, Users, MessageCircle, Cake } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="hero-badge">
                                Our Story
                            </div>
                            <h1 className="hero-title">
                                Baking Dreams into <span className="hero-accent">Reality</span>
                            </h1>
                            <p className="hero-description">
                                What started as a passion project in a small home kitchen has grown into
                                a beloved bakery serving our community with handcrafted treats made with love.
                            </p>
                        </div>
                        <div className="hero-image">
                            <img
                                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                                alt="Baking Process"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section section-white">
                <div className="container">
                    <div className="about-mission">
                        <div className="about-mission-content">
                            <h2 className="section-title">
                                Our <span className="text-accent">Mission</span>
                            </h2>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: 'var(--space-lg)' }}>
                                At joes_bakelicious, we believe that every celebration deserves a perfect centerpiece.
                                Our mission is to create memorable moments through exceptional baked goods that not only
                                taste amazing but also bring joy and smiles to every occasion.
                            </p>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
                                We're committed to using only the finest ingredients, traditional baking methods,
                                and a whole lot of heart in everything we create.
                            </p>
                        </div>
                        <div className="about-mission-image">
                            <img
                                src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80"
                                alt="Fresh Baked Goods"
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section section-pink">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            What Makes Us <span className="text-accent">Special</span>
                        </h2>
                        <p className="section-subtitle">
                            Our commitment to quality and care in every creation
                        </p>
                    </div>
                    <div className="feature-grid">
                        {[
                            {
                                icon: <Heart size={32} />,
                                title: 'Made with Love',
                                desc: 'Every item is handcrafted with passion and attention to detail in our home kitchen.'
                            },
                            {
                                icon: <Award size={32} />,
                                title: 'Premium Ingredients',
                                desc: 'We use only the finest, freshest ingredients with no artificial preservatives.'
                            },
                            {
                                icon: <Users size={32} />,
                                title: 'Custom Creations',
                                desc: 'Your vision, our expertise. We bring your dream cakes and treats to life.'
                            }
                        ].map((item, i) => (
                            <div key={i} className="feature-item">
                                <div className="feature-icon">
                                    {item.icon}
                                </div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-description">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet Joe Section */}
            <section className="section section-white">
                <div className="container">
                    <div className="about-joe">
                        <div className="about-joe-image">
                            <img
                                src="https://images.unsplash.com/photo-1543252965-1f8ff5e59163?w=500&q=80"
                                alt="Joe Baking"
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                        <div className="about-joe-content">
                            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 'var(--space-lg)' }}>
                                Meet <span className="text-accent">Joe</span>
                            </h2>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: 'var(--space-md)' }}>
                                Hi! I'm Joe, the baker behind joes_bakelicious. My journey into baking started
                                in my grandmother's kitchen, where I learned that the secret ingredient to any
                                great recipe is love.
                            </p>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: 'var(--space-md)' }}>
                                After years of perfecting recipes and bringing joy to family and friends, I decided
                                to share my passion with the community. What started as birthday cakes for neighbors
                                has grown into a thriving home bakery.
                            </p>
                            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
                                Every cake, cookie, and pastry that leaves my kitchen carries a piece of that original
                                love and dedication. I can't wait to create something special for you!
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How We Work Section */}
            <section className="section section-pink">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            How We <span className="text-accent">Work</span>
                        </h2>
                        <p className="section-subtitle">
                            From order to delivery, we ensure perfection every step of the way
                        </p>
                    </div>
                    <div className="about-process">
                        {[
                            { step: '01', icon: <MessageCircle size={32} />, title: 'Order & Consult', desc: 'Share your vision with us via WhatsApp or our order form' },
                            { step: '02', icon: <Cake size={32} />, title: 'Custom Design', desc: 'We create a custom design and confirm all details with you' },
                            { step: '03', icon: <Clock size={32} />, title: 'Fresh Baking', desc: 'Your order is baked fresh, never in advance' },
                            { step: '04', icon: <Heart size={32} />, title: 'Delivery', desc: 'We deliver your perfect treat ready to enjoy' }
                        ].map((item, i) => (
                            <div key={i} className="about-process-item">
                                <div className="about-process-step">{item.step}</div>
                                <div className="feature-icon" style={{ margin: '0 auto var(--space-md)' }}>
                                    {item.icon}
                                </div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-description">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2 className="cta-title">Ready to Create Something Amazing?</h2>
                    <p className="cta-description">
                        Let's work together to make your next celebration unforgettable.
                    </p>
                    <div className="cta-buttons">
                        <a href="https://wa.me/1234567890" className="btn-whatsapp">
                            <MessageCircle size={20} />
                            Chat on WhatsApp
                        </a>
                        <Link to="/menu" className="btn-white">
                            View Our Menu
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
