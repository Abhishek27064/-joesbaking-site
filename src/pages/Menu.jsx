import { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Items' },
        { id: 'cakes', name: 'Cakes' },
        { id: 'cookies', name: 'Cookies' },
        { id: 'pastries', name: 'Pastries' },
        { id: 'seasonal', name: 'Seasonal' }
    ];

    const menuItems = [
        // Cakes
        { id: 1, name: 'Classic Chocolate Cake', category: 'cakes', price: '$45', rating: 5, desc: 'Rich & fudgy chocolate layers with ganache', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
        { id: 2, name: 'Berry Vanilla Cake', category: 'cakes', price: '$40', rating: 5, desc: 'Light vanilla sponge with fresh berries', img: 'https://images.unsplash.com/photo-1464349095431-e9a211853df5?w=400&q=80' },
        { id: 3, name: 'Caramel Drip Cake', category: 'cakes', price: '$50', rating: 5, desc: 'Sweet & salty caramel perfection', img: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=400&q=80' },
        { id: 4, name: 'Red Velvet Cake', category: 'cakes', price: '$48', rating: 5, desc: 'Classic favorite with cream cheese frosting', img: 'https://images.unsplash.com/photo-1586788680434-30d32443d468?w=400&q=80' },
        { id: 5, name: 'Lemon Blueberry Cake', category: 'cakes', price: '$42', rating: 5, desc: 'Tangy lemon with fresh blueberries', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80' },
        { id: 6, name: 'Funfetti Birthday Cake', category: 'cakes', price: '$38', rating: 5, desc: 'Colorful celebration in every bite', img: 'https://images.unsplash.com/photo-1626803775151-61d756612f97?w=400&q=80' },

        // Cookies
        { id: 7, name: 'Chocolate Chip Cookies', category: 'cookies', price: '$15', rating: 5, desc: 'Classic cookies with premium chocolate', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80' },
        { id: 8, name: 'Sugar Cookie Box', category: 'cookies', price: '$18', rating: 5, desc: 'Decorated custom sugar cookies (dozen)', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80' },
        { id: 9, name: 'Oatmeal Raisin', category: 'cookies', price: '$14', rating: 5, desc: 'Wholesome oats with plump raisins', img: 'https://images.unsplash.com/photo-1590080876787-86be4df2e879?w=400&q=80' },

        // Pastries
        { id: 10, name: 'Croissants (6 pack)', category: 'pastries', price: '$20', rating: 5, desc: 'Buttery, flaky French pastries', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80' },
        { id: 11, name: 'Fruit Danish', category: 'pastries', price: '$8', rating: 5, desc: 'Delicate pastry with fresh fruit', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80' },
        { id: 12, name: 'Cinnamon Rolls (4 pack)', category: 'pastries', price: '$16', rating: 5, desc: 'Gooey rolls with cream cheese icing', img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=80' },

        // Seasonal
        { id: 13, name: 'Pumpkin Spice Cake', category: 'seasonal', price: '$44', rating: 5, desc: 'Fall favorite with cream cheese frosting', img: 'https://images.unsplash.com/photo-1587241321921-91afa325e6a8?w=400&q=80' },
        { id: 14, name: 'Gingerbread Cookies', category: 'seasonal', price: '$16', rating: 5, desc: 'Festive spiced cookies (dozen)', img: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&q=80' },
        { id: 15, name: 'Holiday Fruit Cake', category: 'seasonal', price: '$52', rating: 5, desc: 'Traditional cake with premium dried fruits', img: 'https://images.unsplash.com/photo-1588195538326-c5f1f23fa438?w=400&q=80' }
    ];

    const filteredItems = activeCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="hero-title" style={{ marginBottom: 'var(--space-md)' }}>
                            Our Delicious <span className="hero-accent">Menu</span>
                        </h1>
                        <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            Every item is handcrafted with love, using the finest ingredients.
                            Pre-order your favorites today!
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

            {/* Menu Items Grid */}
            <section className="section section-white">
                <div className="container">
                    <div className="grid-4">
                        {filteredItems.map(item => (
                            <div key={item.id} className="card">
                                <div className="card-image">
                                    <img src={item.img} alt={item.name} />
                                    <button className="menu-favorite-btn">
                                        <Heart size={20} />
                                    </button>
                                    <div className="menu-rating-badge">
                                        <Star size={14} fill="currentColor" />
                                        <span>{item.rating}</span>
                                    </div>
                                </div>
                                <h3 className="card-title">{item.name}</h3>
                                <p className="card-description">{item.desc}</p>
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
                            Don't See What You're Looking For?
                        </h2>
                        <p className="section-subtitle" style={{ marginBottom: 'var(--space-2xl)' }}>
                            We love creating custom orders! Contact us to discuss your dream cake or special request.
                        </p>
                        <Link to="/contact" className="btn-primary">
                            Request Custom Order
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Menu;
