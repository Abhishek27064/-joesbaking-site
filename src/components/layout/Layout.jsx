import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Instagram, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <div className="navbar-logo-icon">
                        <ShoppingBag size={24} />
                    </div>
                    <span className="navbar-logo-text">joes_bakelicious</span>
                </Link>

                {/* Desktop Menu */}
                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className="navbar-link">Home</Link>
                    <Link to="/menu" className="navbar-link">Menu</Link>
                    <Link to="/about" className="navbar-link">About</Link>
                    <Link to="/gallery" className="navbar-link">Gallery</Link>
                    <Link to="/contact" className="btn-primary">
                        Order Now
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="navbar-mobile-toggle"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
};

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div>
                        <h3 className="footer-brand">joes_bakelicious</h3>
                        <p className="footer-description">
                            Fresh cakes & bakes made at home with love and care.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="footer-title">Quick Links</h4>
                        <div className="footer-links">
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/menu" className="footer-link">Menu</Link>
                            <Link to="/about" className="footer-link">About</Link>
                            <Link to="/gallery" className="footer-link">Gallery</Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="footer-title">Contact</h4>
                        <div className="footer-contact">
                            <div className="footer-contact-item">
                                <Phone size={16} />
                                <span>+1 234 567 890</span>
                            </div>
                            <div className="footer-contact-item">
                                <Mail size={16} />
                                <span>hello@joesbakelicious.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="footer-title">Follow Us</h4>
                        <div className="footer-social">
                            <a href="#" className="footer-social-icon">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {new Date().getFullYear()} joes_bakelicious. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export { Navbar, Footer };
