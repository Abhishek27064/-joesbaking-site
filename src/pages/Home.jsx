import { ArrowRight, Star, Heart, Check, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="hero-badge">
                                Fresh cakes & bakes made at home
                            </div>
                            <h1 className="hero-title">
                                Life is short, <br />
                                <span className="hero-accent">make it sweet.</span>
                            </h1>
                            <p className="hero-description">
                                Handcrafted cakes, cookies, and pastries made with love in our home kitchen. Fresh ingredients, unforgettable flavors.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/menu" className="btn-primary">
                                    See Menu <ArrowRight size={20} />
                                </Link>
                                <Link to="/contact" className="btn-secondary">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        <div className="hero-image">
                            <img
                                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"
                                alt="Delicious Cake"
                            />
                            <div className="hero-badge-floating">
                                <div className="hero-badge-icon">
                                    <Star fill="currentColor" size={24} />
                                </div>
                                <div>
                                    <p className="card-title">Top Rated</p>
                                    <p className="card-description">5 Star Bakery</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Offer */}
            <section className="section section-white">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            What We <span className="text-accent">Offer</span>
                        </h2>
                    </div>
                    <div className="grid-4">
                        {[
                            { title: "Birthday Cakes", icon: "🎂" },
                            { title: "Custom Cakes", icon: "✨" },
                            { title: "Cookies & Pastries", icon: "🍪" },
                            { title: "Seasonal Specials", icon: "🎄" }
                        ].map((item, i) => (
                            <div key={i} className="card card-pink">
                                <div className="card-icon">{item.icon}</div>
                                <h3 className="card-title text-center">{item.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="section section-pink">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '48px' }}>
                        <div>
                            <h2 className="section-title" style={{ marginBottom: '8px' }}>
                                Best <span className="text-accent">Sellers</span>
                            </h2>
                            <p className="section-subtitle">Our most loved creations</p>
                        </div>
                        <Link to="/menu" style={{ color: 'var(--color-accent)', fontWeight: '700', display: 'none' }} className="navbar-link">
                            View Full Menu <ArrowRight size={16} style={{ display: 'inline' }} />
                        </Link>
                    </div>

                    <div className="grid-4">
                        {[
                            { name: "Classic Chocolate", price: "$45", desc: "Rich & fudgy", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80" },
                            { name: "Berry Vanilla", price: "$40", desc: "Light & fruity", img: "https://images.unsplash.com/photo-1464349095431-e9a211853df5?w=400&q=80" },
                            { name: "Caramel Drip", price: "$50", desc: "Sweet & salty", img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=400&q=80" },
                            { name: "Red Velvet", price: "$48", desc: "Classic favorite", img: "https://images.unsplash.com/photo-1586788680434-30d32443d468?w=400&q=80" }
                        ].map((item, i) => (
                            <div key={i} className="card">
                                <div className="card-image">
                                    <img src={item.img} alt={item.name} />
                                    <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'white', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', boxShadow: 'var(--shadow-md)' }}>
                                        <Heart size={20} />
                                    </button>
                                </div>
                                <h3 className="card-title">{item.name}</h3>
                                <p className="card-description">{item.desc}</p>
                                <div className="card-footer">
                                    <span className="card-price">{item.price}</span>
                                    <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
                                        Order
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section section-white">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            Why Choose <span className="text-accent">joes_bakelicious</span>?
                        </h2>
                    </div>
                    <div className="feature-grid">
                        {[
                            { title: "100% Homemade", desc: "Made in our home kitchen with care." },
                            { title: "Fresh Ingredients", desc: "No preservatives, just pure goodness." },
                            { title: "Custom Designs", desc: "We bring your cake vision to life." }
                        ].map((item, i) => (
                            <div key={i} className="feature-item">
                                <div className="feature-icon">
                                    <Check size={32} />
                                </div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-description">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Preview */}
            <section className="section section-pink">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            From Our <span className="text-accent">Oven</span>
                        </h2>
                        <p className="section-subtitle">A glimpse of our recent creations</p>
                    </div>
                    <div className="gallery-grid">
                        {[
                            "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80",
                            "https://images.unsplash.com/photo-1626803775151-61d756612f97?w=400&q=80",
                            "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=80",
                            "https://images.unsplash.com/photo-1588195538326-c5f1f23fa438?w=400&q=80"
                        ].map((src, i) => (
                            <div key={i} className="gallery-item">
                                <img src={src} alt="Gallery item" />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-lg">
                        <Link to="/gallery" style={{ color: 'var(--color-accent)', fontWeight: '700', fontSize: '1.125rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            View Full Gallery <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section section-white">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div className="testimonial">
                        <div className="testimonial-icon">
                            <MessageCircle size={32} />
                        </div>
                        <p className="testimonial-quote">
                            "The best chocolate cake I've ever had! It was so moist and the design was exactly what I wanted for my daughter's birthday."
                        </p>
                        <div>
                            <p className="testimonial-author">Sarah J.</p>
                            <p className="testimonial-role">Happy Customer</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <h2 className="cta-title">Ready to Order?</h2>
                    <p className="cta-description">
                        Have a custom design in mind or craving something sweet? <br />
                        Reach out to us now!
                    </p>
                    <div className="cta-buttons">
                        <a href="https://wa.me/1234567890" className="btn-whatsapp">
                            <MessageCircle size={20} />
                            Chat on WhatsApp
                        </a>
                        <Link to="/contact" className="btn-white">
                            Fill Order Form
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
