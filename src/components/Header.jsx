import React from 'react';

const Header = () => {
    return (
        <header className="hero">
            <div className="hero-content">
                <h2 className="hero-subtitle">Merhaba, Ben</h2>
                <h1 className="hero-title">Ela Seyit Ali</h1>
                <p className="hero-description">
                    Geleceğin teknolojilerini tasarlayan bir <span>Yazılım Mühendisliği</span> öğrencisiyim.
                    Modern web deneyimleri ve etkileyici kullanıcı arayüzleri oluşturmaya odaklanıyorum.
                </p>
                <div className="hero-btns">
                    <a href="#projects" className="btn-primary">Projelerimi Gör</a>
                    <a href="#contact" className="btn-secondary">İletişime Geç</a>
                </div>
            </div>
            <div className="hero-blob"></div>
        </header>
    );
};

export default Header;
