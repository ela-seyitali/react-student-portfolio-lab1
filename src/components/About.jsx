import React from 'react';

const About = () => {
    return (
        <section id="about">
            <h2>Hakkımda</h2>
            <div className="about-content">
                <figure>
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ela" alt="Ela Seyitali" />
                </figure>
                <div>
                    <p>
                        Teknolojiye olan tutkum, karmaşık sorunlara basit ve zarif çözümler bulma isteğimden besleniyor.
                        Sürekli öğrenen ve kendini geliştiren bir mühendis adayı olarak, en güncel teknolojilerle
                        projeler üretiyorum.
                    </p>
                    <ul className="skill-tags" role="list" aria-label="Beceri etiketleri">
                        <li>HTML5</li>
                        <li>CSS3</li>
                        <li>JavaScript</li>
                        <li>React</li>
                        <li>TypeScript</li>
                        <li>Git</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
