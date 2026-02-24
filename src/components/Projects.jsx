import React from 'react';

const Projects = () => {
    const projectList = [
        {
            title: "AI Chat Assistant",
            description: "A real-time AI companion built with React and advanced LLMs.",
            tags: ["React", "NLP", "Socket.io"],
            link: "#"
        },
        {
            title: "FinTech Dashboard",
            description: "Comprehensive financial analytics platform with beautiful charts.",
            tags: ["Next.js", "D3.js", "Tailwind"],
            link: "#"
        },
        {
            title: "Social Media Platform",
            description: "Modern social engine with real-time updates and media sharing.",
            tags: ["TypeScript", "Firebase", "React"],
            link: "#"
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="section-header">
                <span className="section-tag">/ 02</span>
                <h2 className="section-title">En Son Çalışmalar</h2>
            </div>
            <div className="projects-grid">
                {projectList.map((project, index) => (
                    <article key={index} className="project-card glass">
                        <figure className="project-thumbnail">
                            <img src={`https://picsum.photos/seed/${index + 20}/400/250`} alt={`${project.title} projesinin ekran görüntüsü`} />
                        </figure>
                        <div className="project-info">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                            </div>
                        </div>
                        <a href={project.link} className="project-link" aria-label={`${project.title} projesini görüntüle`}>→</a>
                    </article>
                ))}
            </div>

        </section>
    );
};

export default Projects;
