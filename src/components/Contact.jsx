import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
        alert('Mesajınız başarıyla gönderildi (Console kontrol ediniz)');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="section glass">
            <div className="section-header">
                <span className="section-tag">/ 03</span>
                <h2 className="section-title">İletişim</h2>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <fieldset>
                    <legend className="sr-only">İletişim Formu Bilgileri</legend>
                    <div className="form-row">
                        <div className="input-group">
                            <label htmlFor="name">Ad Soyad:</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Örn: Ela Seyitali"
                                required
                                minLength="2"
                                aria-describedby="name-error"
                            />
                            <small id="name-error" className="error-msg" role="alert"></small>
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">E-posta:</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Örn: ela@example.com"
                                required
                                aria-describedby="email-error"
                            />
                            <small id="email-error" className="error-msg" role="alert"></small>
                        </div>
                    </div>
                    <div className="input-group">
                        <label htmlFor="message">Mesajınız:</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Mesajınızı buraya yazın..."
                            rows="5"
                            required
                            minLength="10"
                            aria-describedby="message-error"
                        ></textarea>
                        <small id="message-error" className="error-msg" role="alert"></small>
                    </div>
                    <button type="submit" className="btn-primary">Mesaj Gönder</button>
                </fieldset>
            </form>

        </section>
    );
};

export default Contact;
