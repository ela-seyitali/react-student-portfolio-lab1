import React from 'react';

const About = () => {
    return (
        <section id="about" className="section glass">
            <div className="section-header">
                <span className="section-tag">/ 01</span>
                <h2 className="section-title">Hakkımda</h2>
            </div>
            <div className="about-content">
                <figure className="profile-figure">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ela" alt="Ela Seyitali'nin profesyonel vesikalık fotoğrafı" />
                    <figcaption>Ela Seyitali</figcaption>
                </figure>
                <p>

                    Teknolojiye olan tutkum, karmaşık sorunlara basit ve zarif çözümler bulma isteğimden besleniyor.
                    Sürekli öğrenen ve kendini geliştiren bir mühendis adayı olarak, en güncel teknolojilerle
                    projeler üretiyorum.
                </p>
                <div className="skills-grid">
                    <div className="skill-item">React</div>
                    <div className="skill-item">JavaScript</div>
                    <div className="skill-item">Node.js</div>
                    <div className="skill-item">UI/UX Design</div>
                    <div className="skill-item">Git</div>
                    <div className="skill-item">Python</div>
                </div>
            </div>
        </section>
    );
};

export default About;
