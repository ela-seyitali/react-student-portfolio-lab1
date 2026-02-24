import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar" aria-label="Ana navigasyon">
            <div className="nav-logo">ES<span>.</span></div>
            <ul className="nav-links">
                <li><a href="#about">Hakkımda</a></li>
                <li><a href="#projects">Projeler</a></li>
                <li><a href="#contact">İletişim</a></li>
            </ul>
            <button className="nav-cta">Konuşalım</button>
        </nav>
    );
};

export default Navbar;
