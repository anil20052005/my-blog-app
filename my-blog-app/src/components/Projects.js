import React from 'react';
import '../styles/main.css';

const Projects = () => {
    const dummyProjects = [
        {
            id: 1,
            name: "E-Ticaret Sitesi",
            description: "HTML CSS JAVASCRİPT kullanarak yaptığım e ticaret sitesi.",
            image: "/website.png",
            link: "https://github.com/anil20052005/web-sitesi"
        },
        {
            id: 2,
            name: "Film Sitesi",
            description: "HTML CSS JAVASCRİPT kullanarak API KEY ile yaptığım film sitesi.",
            image: "/film.png",
            link: "https://github.com/anil20052005/film"
        },
        {
            id: 3,
            name: "Yılan Oyunu",
            description: "HTML CSS JAVASCRİPT kullanarak yaptığım web tabanlı bir yılan oyunu.",
            image: "/yılan.png",
            link: "https://github.com/anil20052005/deneme/tree/master/oyun1"
        },
        {
            id: 4,
            name: "Hava Durumu",
            description: "HTML CSS JAVASCRİPT kullanarak yaptığım web tabanlı bir hava durumu.",
            image: "/havadurumu.png",
            link: "https://github.com/anil20052005/deneme/tree/master/oyun1"
        }
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2>Projelerim</h2>
                <div className="project-list">
                    {dummyProjects.map(project => (
                        <div key={project.id} className="project-card">
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <img src={project.image} alt={project.name} className="project-image" />
                                <div className="project-content">
                                    <h3>{project.name}</h3>
                                    <p>{project.description}</p>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;