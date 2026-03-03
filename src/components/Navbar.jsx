import React from 'react';

const Navbar = () => {
    return (
        <header>
            <div className="site-title">Ela Seyitali</div>
            <nav>
                <ul role="list">
                    <li><a href="#about">Hakkımda</a></li>
                    <li><a href="#projects">Projeler</a></li>
                    <li><a href="#contact">İletişim</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;
