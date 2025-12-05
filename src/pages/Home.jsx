import { ArrowRight, Star, Heart, Check, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import homeData from '../data/homePageData.json';
import siteConfig from '../data/siteConfig.json';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="hero-badge">
                                {homeData.hero.badge}
                            </div>
                            <h1 className="hero-title">
                                {homeData.hero.title} <br />
                                <span className="hero-accent">{homeData.hero.titleAccent}</span>
                            </h1>
                            <p className="hero-description">
                                {homeData.hero.description}
                            </p>
                            <div className="hero-buttons">
                                {homeData.hero.buttons.map((button, index) => (
                                    <Link
                                        key={index}
                                        to={button.link}
                                        className={button.type === 'primary' ? 'btn-primary' : 'btn-secondary'}
                                    >
                                        {button.text} {button.type === 'primary' && <ArrowRight size={20} />}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="hero-image">
                            <img
                                src={homeData.hero.image}
                                alt={homeData.hero.imageAlt}
                            />
                            <div className="hero-badge-floating">
                                <div className="hero-badge-icon">
                                    <Star fill="currentColor" size={24} />
                                </div>
                                <div>
                                    <p className="card-title">{homeData.hero.floatingBadge.title}</p>
                                    <p className="card-description">{homeData.hero.floatingBadge.subtitle}</p>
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
                            {homeData.offerings.title} <span className="text-accent">{homeData.offerings.titleAccent}</span>
                        </h2>
                    </div>
                    <div className="grid-4">
                        {homeData.offerings.items.map((item, i) => (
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
                                {homeData.bestSellers.title} <span className="text-accent">{homeData.bestSellers.titleAccent}</span>
                            </h2>
                            <p className="section-subtitle">{homeData.bestSellers.subtitle}</p>
                        </div>
                    </div>

                    <div className="grid-4">
                        {homeData.bestSellers.items.map((item, i) => (
                            <div key={i} className="card">
                                <div className="card-image">
                                    <img src={item.image} alt={item.name} />
                                    <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'white', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', boxShadow: 'var(--shadow-md)' }}>
                                        <Heart size={20} />
                                    </button>
                                </div>
                                <h3 className="card-title">{item.name}</h3>
                                <p className="card-description">{item.description}</p>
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
                            {homeData.whyChooseUs.title} <span className="text-accent">{homeData.whyChooseUs.titleAccent}</span>?
                        </h2>
                    </div>
                    <div className="feature-grid">
                        {homeData.whyChooseUs.features.map((item, i) => (
                            <div key={i} className="feature-item">
                                <div className="feature-icon">
                                    <Check size={32} />
                                </div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-description">{item.description}</p>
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
                            {homeData.galleryPreview.title} <span className="text-accent">{homeData.galleryPreview.titleAccent}</span>
                        </h2>
                        <p className="section-subtitle">{homeData.galleryPreview.subtitle}</p>
                    </div>
                    <div className="gallery-grid">
                        {homeData.galleryPreview.images.map((src, i) => (
                            <div key={i} className="gallery-item">
                                <img src={src} alt="Gallery item" />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-lg">
                        <Link to={homeData.galleryPreview.ctaLink} style={{ color: 'var(--color-accent)', fontWeight: '700', fontSize: '1.125rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            {homeData.galleryPreview.ctaText} <ArrowRight size={20} />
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
                            "{homeData.testimonial.quote}"
                        </p>
                        <div>
                            <p className="testimonial-author">{homeData.testimonial.author}</p>
                            <p className="testimonial-role">{homeData.testimonial.role}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <h2 className="cta-title">{homeData.cta.title}</h2>
                    <p className="cta-description">
                        {homeData.cta.description}
                    </p>
                    <div className="cta-buttons">
                        {homeData.cta.buttons.map((button, index) => (
                            button.type === 'whatsapp' ? (
                                <a key={index} href={siteConfig.contact.whatsappUrl} className="btn-whatsapp">
                                    <MessageCircle size={20} />
                                    {button.text}
                                </a>
                            ) : (
                                <Link key={index} to={button.link} className="btn-white">
                                    {button.text}
                                </Link>
                            )
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
