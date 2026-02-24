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
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="input-group">
                        <label htmlFor="name">Adınız</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            required
                        />
                    </div>
                </div>
                <div className="input-group">
                    <label htmlFor="message">Mesajınız</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Fikriniz nedir?"
                        rows="5"
                        required
                    ></textarea>
                </div>
                <button type="submit" className="btn-primary">Mesaj Gönder</button>
            </form>
        </section>
    );
};

export default Contact;
