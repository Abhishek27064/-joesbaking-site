import { useState } from 'react';
import { MessageCircle, Check, ShoppingBag, User, Phone, Mail, MapPin, Calendar, FileText } from 'lucide-react';
import contactData from '../data/contactPageData.json';
import menuData from '../data/menuData.json';
import siteConfig from '../data/siteConfig.json';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        orderType: '',
        selectedItems: [],
        orderDetails: '',
        deliveryDate: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [estimatedPrice, setEstimatedPrice] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleItemSelection = (e) => {
        const options = e.target.options;
        const selected = [];
        for (let i = 0; i < options.length; i++) {
            if (options[i].selected) {
                selected.push(options[i].value);
            }
        }
        setFormData(prev => ({
            ...prev,
            selectedItems: selected
        }));

        // Calculate estimated price
        let total = 0;
        selected.forEach(itemId => {
            const item = menuData.items.find(i => i.id === parseInt(itemId));
            if (item) {
                total += parseFloat(item.price.replace('$', ''));
            }
        });
        setEstimatedPrice(total);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate required fields
        if (!formData.name || !formData.phone || !formData.address || !formData.orderType) {
            alert(contactData.pageContent.form.errorMessage);
            return;
        }

        // Here you would typically send the form data to a backend
        console.log('Order submitted:', formData);

        // Show success message
        setSubmitted(true);

        // Reset form after 5 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: '',
                phone: '',
                email: '',
                address: '',
                orderType: '',
                selectedItems: [],
                orderDetails: '',
                deliveryDate: '',
                message: ''
            });
            setEstimatedPrice(0);
        }, 5000);
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="hero-title" style={{ marginBottom: 'var(--space-md)' }}>
                            {contactData.pageContent.hero.title} <span className="hero-accent">{contactData.pageContent.hero.titleAccent}</span>
                        </h1>
                        <p className="hero-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            {contactData.pageContent.hero.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Order Form */}
            <section className="section section-white">
                <div className="container" style={{ maxWidth: '800px' }}>
                    {submitted ? (
                        <div className="contact-success">
                            <div className="contact-success-icon">
                                <Check size={48} />
                            </div>
                            <h2 className="section-title">{contactData.pageContent.form.successMessage}</h2>
                            <p className="section-subtitle">We'll be in touch soon!</p>
                        </div>
                    ) : (
                        <div className="contact-form-container">
                            <div className="section-header">
                                <h2 className="section-title">{contactData.pageContent.form.title}</h2>
                                <p className="section-subtitle">{contactData.pageContent.form.subtitle}</p>
                            </div>

                            <form onSubmit={handleSubmit} className="contact-form">
                                {/* Name */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <User size={18} />
                                        {contactData.pageContent.form.fields.name.label} *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.name.placeholder}
                                        className="form-input"
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <Phone size={18} />
                                        {contactData.pageContent.form.fields.phone.label} *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.phone.placeholder}
                                        className="form-input"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <Mail size={18} />
                                        {contactData.pageContent.form.fields.email.label}
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.email.placeholder}
                                        className="form-input"
                                    />
                                </div>

                                {/* Address */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <MapPin size={18} />
                                        {contactData.pageContent.form.fields.address.label} *
                                    </label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.address.placeholder}
                                        className="form-textarea"
                                        rows="3"
                                        required
                                    />
                                </div>

                                {/* Order Type */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <ShoppingBag size={18} />
                                        {contactData.pageContent.form.fields.orderType.label} *
                                    </label>
                                    <select
                                        name="orderType"
                                        value={formData.orderType}
                                        onChange={handleChange}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">Choose an option</option>
                                        {contactData.pageContent.form.fields.orderType.options.map((option, index) => (
                                            <option key={index} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Menu Selection (if applicable) */}
                                {formData.orderType === 'Select from Menu' && (
                                    <div className="form-group">
                                        <label className="form-label">
                                            <ShoppingBag size={18} />
                                            Select Items from Menu
                                        </label>
                                        <select
                                            multiple
                                            onChange={handleItemSelection}
                                            className="form-select"
                                            style={{ height: '150px' }}
                                        >
                                            {menuData.items.map(item => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name} - {item.price}
                                                </option>
                                            ))}
                                        </select>
                                        <small style={{ color: 'var(--color-text-light)', marginTop: 'var(--space-xs)', display: 'block' }}>
                                            Hold Ctrl (Cmd on Mac) to select multiple items
                                        </small>
                                        {estimatedPrice > 0 && (
                                            <div className="price-estimate">
                                                Estimated Total: <strong>${estimatedPrice.toFixed(2)}</strong>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Order Details */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <FileText size={18} />
                                        {contactData.pageContent.form.fields.orderDetails.label} *
                                    </label>
                                    <textarea
                                        name="orderDetails"
                                        value={formData.orderDetails}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.orderDetails.placeholder}
                                        className="form-textarea"
                                        rows="4"
                                        required
                                    />
                                </div>

                                {/* Delivery Date */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <Calendar size={18} />
                                        {contactData.pageContent.form.fields.deliveryDate.label} *
                                    </label>
                                    <input
                                        type="date"
                                        name="deliveryDate"
                                        value={formData.deliveryDate}
                                        onChange={handleChange}
                                        className="form-input"
                                        min={new Date().toISOString().split('T')[0]}
                                        required
                                    />
                                </div>

                                {/* Additional Message */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <MessageCircle size={18} />
                                        {contactData.pageContent.form.fields.message.label}
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder={contactData.pageContent.form.fields.message.placeholder}
                                        className="form-textarea"
                                        rows="3"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    <ShoppingBag size={20} />
                                    {contactData.pageContent.form.submitButton}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </section>

            {/* How It Works */}
            <section className="section section-pink">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">{contactData.pageContent.info.title}</h2>
                    </div>
                    <div className="about-process">
                        {contactData.pageContent.info.steps.map((step, index) => (
                            <div key={index} className="about-process-item">
                                <div className="about-process-step">{step.number}</div>
                                <h3 className="feature-title">{step.title}</h3>
                                <p className="feature-description">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WhatsApp Alternative */}
            <section className="section section-white">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">{contactData.pageContent.alternativeContact.title}</h2>
                        <p className="section-subtitle" style={{ marginBottom: 'var(--space-2xl)' }}>
                            {contactData.pageContent.alternativeContact.description}
                        </p>
                        <a href={siteConfig.contact.whatsappUrl} className="btn-whatsapp">
                            <MessageCircle size={20} />
                            {contactData.pageContent.alternativeContact.buttonText}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
