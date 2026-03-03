import React from 'react';

const Projects = () => {
    const projectList = [
        {
            title: "E-Ticaret Sitesi",
            description: "React ve Node.js ile geliştirilmiş tam kapsamlı bir e-ticaret uygulaması.",
            tags: ["React", "Node.js", "MongoDB"],
            image: "https://picsum.photos/seed/project1/400/250"
        },
        {
            title: "Blog Uygulaması",
            description: "Kişisel blog platformu. Markdown destekli yazı editörü.",
            tags: ["TypeScript", "Next.js"],
            image: "https://picsum.photos/seed/project2/400/250"
        },
        {
            title: "Hava Durumu",
            description: "OpenWeather API ile anlık hava durumu bilgisi.",
            tags: ["JavaScript", "API"],
            image: "https://picsum.photos/seed/project3/400/250"
        }
    ];

    return (
        <section id="projects">
            <h2>Projelerim</h2>
            <div className="project-grid">
                {projectList.map((project, index) => (
                    <article key={index} className="project-card">
                        <img src={project.image} alt={`${project.title} ekran görüntüsü`} />
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <ul className="skill-tags">
                            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Projects;
