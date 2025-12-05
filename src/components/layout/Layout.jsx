import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Instagram, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import siteConfig from '../../data/siteConfig.json';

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
                    <span className="navbar-logo-text">{siteConfig.siteName}</span>
                </Link>

                {/* Desktop Menu */}
                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    {siteConfig.navigation.map((item, index) => (
                        <Link key={index} to={item.path} className="navbar-link">
                            {item.label}
                        </Link>
                    ))}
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
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div>
                        <h3 className="footer-brand">{siteConfig.footer.brand.name}</h3>
                        <p className="footer-description">
                            {siteConfig.footer.brand.description}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="footer-title">Quick Links</h4>
                        <div className="footer-links">
                            {siteConfig.footer.quickLinks.map((link, index) => (
                                <Link key={index} to={link.path} className="footer-link">
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="footer-title">Contact</h4>
                        <div className="footer-contact">
                            <div className="footer-contact-item">
                                <Phone size={16} />
                                <span>{siteConfig.contact.phone}</span>
                            </div>
                            <div className="footer-contact-item">
                                <Mail size={16} />
                                <span>{siteConfig.contact.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="footer-title">Follow Us</h4>
                        <div className="footer-social">
                            <a href={siteConfig.social.instagram.url} className="footer-social-icon">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {currentYear} {siteConfig.footer.copyright}
                </div>
            </div>
        </footer>
    );
};

export { Navbar, Footer };
