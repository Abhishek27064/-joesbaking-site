import { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import menuData from '../data/menuData.json';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredItems = activeCategory === 'all'
        ? menuData.items
        : menuData.items.filter(item => item.category === activeCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="hero-title" style={{ marginBottom: 'var(--space-md)' }}>
                            {menuData.pageContent.hero.title.split(' ').slice(0, -1).join(' ')} <span className="hero-accent">{menuData.pageContent.hero.title.split(' ').slice(-1)}</span>
                        </h1>
                        <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            {menuData.pageContent.hero.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="section section-white" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: '0' }}>
                <div className="container">
                    <div className="menu-categories">
                        {menuData.categories.map(category => (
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

            {/* Menu Items Grid */}
            <section className="section section-white">
                <div className="container">
                    <div className="grid-4">
                        {filteredItems.map(item => (
                            <div key={item.id} className="card">
                                <div className="card-image">
                                    <img src={item.image} alt={item.name} />
                                    <button className="menu-favorite-btn">
                                        <Heart size={20} />
                                    </button>
                                    <div className="menu-rating-badge">
                                        <Star size={14} fill="currentColor" />
                                        <span>{item.rating}</span>
                                    </div>
                                </div>
                                <h3 className="card-title">{item.name}</h3>
                                <p className="card-description">{item.description}</p>
                                <div className="card-footer">
                                    <span className="card-price">{item.price}</span>
                                    <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
                                        <ShoppingBag size={16} />
                                        Order
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section section-pink">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">
                            {menuData.pageContent.cta.title}
                        </h2>
                        <p className="section-subtitle" style={{ marginBottom: 'var(--space-2xl)' }}>
                            {menuData.pageContent.cta.description}
                        </p>
                        <Link to={menuData.pageContent.cta.buttonLink} className="btn-primary">
                            {menuData.pageContent.cta.buttonText}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Menu;
