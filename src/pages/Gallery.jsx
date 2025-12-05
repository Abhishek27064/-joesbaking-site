import { useState } from 'react';
import { Instagram } from 'lucide-react';
import galleryData from '../data/galleryData.json';

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredItems = activeCategory === 'all'
        ? galleryData.items
        : galleryData.items.filter(item => item.category === activeCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="hero-title" style={{ marginBottom: 'var(--space-md)' }}>
                            {galleryData.pageContent.hero.title.split(' ').slice(0, -1).join(' ')} <span className="hero-accent">{galleryData.pageContent.hero.title.split(' ').slice(-1)}</span>
                        </h1>
                        <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            {galleryData.pageContent.hero.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="section section-white" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: '0' }}>
                <div className="container">
                    <div className="menu-categories">
                        {galleryData.categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`menu-category-btn ${activeCategory === category.id ? 'active' : ''}`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="section section-white">
                <div className="container">
                    <div className="gallery-grid">
                        {filteredItems.map(item => (
                            <div key={item.id} className="gallery-item" style={{ position: 'relative', height: '300px' }}>
                                <img src={item.image} alt={item.title} />
                                <div className="gallery-overlay">
                                    <div className="gallery-overlay-content">
                                        <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px' }}>{item.title}</h3>
                                        <span style={{ color: 'var(--color-accent)', background: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.875rem', fontWeight: '600' }}>
                                            {galleryData.categories.find(c => c.id === item.category)?.name}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram Feed CTA */}
            <section className="section section-pink">
                <div className="container">
                    <div className="text-center">
                        <div style={{
                            width: '64px',
                            height: '64px',
                            background: 'white',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto var(--space-md)',
                            boxShadow: 'var(--shadow-md)',
                            color: '#E1306C'
                        }}>
                            <Instagram size={32} />
                        </div>
                        <h2 className="section-title">
                            {galleryData.pageContent.cta.title}
                        </h2>
                        <p className="section-subtitle" style={{ marginBottom: 'var(--space-2xl)' }}>
                            {galleryData.pageContent.cta.description}
                        </p>
                        <a href={galleryData.pageContent.cta.buttonLink} className="btn-primary">
                            {galleryData.pageContent.cta.buttonText}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
