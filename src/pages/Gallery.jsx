import { useState } from 'react';
import { Instagram, ZoomIn } from 'lucide-react';

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Photos' },
        { id: 'wedding', name: 'Wedding Cakes' },
        { id: 'birthday', name: 'Birthday' },
        { id: 'custom', name: 'Custom Designs' },
        { id: 'cupcakes', name: 'Cupcakes & More' }
    ];

    const galleryItems = [
        // Wedding
        { id: 1, category: 'wedding', img: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&q=80', title: 'Elegant Floral Tier' },
        { id: 2, category: 'wedding', img: 'https://images.unsplash.com/photo-1546852199-2d8e8c4daacd?w=600&q=80', title: 'Rustic Naked Cake' },
        { id: 3, category: 'wedding', img: 'https://images.unsplash.com/photo-1525253013412-55c1a69a5738?w=600&q=80', title: 'Classic White Wedding' },

        // Birthday
        { id: 4, category: 'birthday', img: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&q=80', title: 'Rainbow Drip Cake' },
        { id: 5, category: 'birthday', img: 'https://images.unsplash.com/photo-1562772379-08f67f61900a?w=600&q=80', title: 'Chocolate Overload' },
        { id: 6, category: 'birthday', img: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80', title: 'Unicorn Fantasy' },

        // Custom
        { id: 7, category: 'custom', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80', title: 'Anniversary Special' },
        { id: 8, category: 'custom', img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80', title: 'Graduation Theme' },
        { id: 9, category: 'custom', img: 'https://images.unsplash.com/photo-1586788680434-30d32443d468?w=600&q=80', title: 'Baby Shower' },

        // Cupcakes
        { id: 10, category: 'cupcakes', img: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&q=80', title: 'Floral Cupcakes' },
        { id: 11, category: 'cupcakes', img: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&q=80', title: 'Gourmet Assortment' },
        { id: 12, category: 'cupcakes', img: 'https://images.unsplash.com/photo-1599785209707-3085c7462568?w=600&q=80', title: 'Red Velvet Bites' }
    ];

    const filteredItems = activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="hero-title" style={{ marginBottom: 'var(--space-md)' }}>
                            Our <span className="hero-accent">Masterpieces</span>
                        </h1>
                        <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            Browse through our collection of custom cakes and treats.
                            Each creation is a work of art, made to make your celebration special.
                        </p>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="section section-white" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: '0' }}>
                <div className="container">
                    <div className="menu-categories">
                        {categories.map(category => (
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
                                <img src={item.img} alt={item.title} />
                                <div className="gallery-overlay">
                                    <div className="gallery-overlay-content">
                                        <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px' }}>{item.title}</h3>
                                        <span style={{ color: 'var(--color-accent)', background: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.875rem', fontWeight: '600' }}>
                                            {categories.find(c => c.id === item.category)?.name}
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
                            Follow Us on Instagram
                        </h2>
                        <p className="section-subtitle" style={{ marginBottom: 'var(--space-2xl)' }}>
                            See our latest creations and behind-the-scenes moments @joes_bakelicious
                        </p>
                        <a href="#" className="btn-primary">
                            Follow Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
