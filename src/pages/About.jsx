import { Heart, Award, Clock, Users, MessageCircle, Cake } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutData from '../data/aboutPageData.json';
import siteConfig from '../data/siteConfig.json';

// Icon mapping
const iconMap = {
    Heart: Heart,
    Award: Award,
    Clock: Clock,
    Users: Users,
    MessageCircle: MessageCircle,
    Cake: Cake
};

const About = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="hero-badge">
                                {aboutData.hero.badge}
                            </div>
                            <h1 className="hero-title">
                                {aboutData.hero.title} <span className="hero-accent">{aboutData.hero.titleAccent}</span>
                            </h1>
                            <p className="hero-description">
                                {aboutData.hero.description}
                            </p>
                        </div>
                        <div className="hero-image">
                            <img
                                src={aboutData.hero.image}
                                alt={aboutData.hero.imageAlt}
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
                                {aboutData.mission.title} <span className="text-accent">{aboutData.mission.titleAccent}</span>
                            </h2>
                            {aboutData.mission.paragraphs.map((paragraph, index) => (
                                <p key={index} style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: index < aboutData.mission.paragraphs.length - 1 ? 'var(--space-lg)' : '0' }}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                        <div className="about-mission-image">
                            <img
                                src={aboutData.mission.image}
                                alt={aboutData.mission.imageAlt}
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
                            {aboutData.values.title} <span className="text-accent">{aboutData.values.titleAccent}</span>
                        </h2>
                        <p className="section-subtitle">
                            {aboutData.values.subtitle}
                        </p>
                    </div>
                    <div className="feature-grid">
                        {aboutData.values.items.map((item, i) => {
                            const IconComponent = iconMap[item.icon];
                            return (
                                <div key={i} className="feature-item">
                                    <div className="feature-icon">
                                        {IconComponent && <IconComponent size={32} />}
                                    </div>
                                    <h3 className="feature-title">{item.title}</h3>
                                    <p className="feature-description">{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Meet Joe Section */}
            <section className="section section-white">
                <div className="container">
                    <div className="about-joe">
                        <div className="about-joe-image">
                            <img
                                src={aboutData.meetJoe.image}
                                alt={aboutData.meetJoe.imageAlt}
                                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </div>
                        <div className="about-joe-content">
                            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 'var(--space-lg)' }}>
                                {aboutData.meetJoe.title} <span className="text-accent">{aboutData.meetJoe.titleAccent}</span>
                            </h2>
                            {aboutData.meetJoe.paragraphs.map((paragraph, index) => (
                                <p key={index} style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: index < aboutData.meetJoe.paragraphs.length - 1 ? 'var(--space-md)' : '0' }}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* How We Work Section */}
            <section className="section section-pink">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            {aboutData.process.title} <span className="text-accent">{aboutData.process.titleAccent}</span>
                        </h2>
                        <p className="section-subtitle">
                            {aboutData.process.subtitle}
                        </p>
                    </div>
                    <div className="about-process">
                        {aboutData.process.steps.map((item, i) => {
                            const IconComponent = iconMap[item.icon];
                            return (
                                <div key={i} className="about-process-item">
                                    <div className="about-process-step">{item.number}</div>
                                    <div className="feature-icon" style={{ margin: '0 auto var(--space-md)' }}>
                                        {IconComponent && <IconComponent size={32} />}
                                    </div>
                                    <h3 className="feature-title">{item.title}</h3>
                                    <p className="feature-description">{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2 className="cta-title">{aboutData.cta.title}</h2>
                    <p className="cta-description">
                        {aboutData.cta.description}
                    </p>
                    <div className="cta-buttons">
                        {aboutData.cta.buttons.map((button, index) => (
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

export default About;
