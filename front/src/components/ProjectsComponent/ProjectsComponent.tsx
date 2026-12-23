
import { useState, useEffect } from "react";
import "./ProjectsComponent.css";

import JiraChillImage from "../../assets/JiraChill.png";
import LandingPageImage from "../../assets/lis-pagina.jpg";
import lisfullpage from "../../assets/lis-pagina2.jpg";
import veterinariapage from "../../assets/veterinaria screenshot.jpg";
import veterinariafullpage from "../../assets/veterinaria screenshot2.jpg";
import kioskopage from "../../assets/kiosko-manager.jpg";

// Estructura de los proyectos
interface Project {
  title: string;
  image: string;
  fullpage?: string;
  description: string;
  technologies: string;
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "Kiosko Manager",
    image: kioskopage,
    fullpage: kioskopage,
    description:
      "Sistema de gestión de stock, ventas y productos desarrollado con ASP.NET, PostgreSQL y React.",
    technologies:
      "C# • ASP.NET • PostgreSQL • React",
    // Agregar github y demo cuando estén disponibles
  },
  {
    title: "veterinaria-app",
    image: veterinariapage,
    fullpage: veterinariafullpage,
    description:
      "Aplicación de gestión de caja para veterinarias CRUD completo, registro de ventas y control de inventario.",
    technologies:
      "React • TypeScript • Node.js • PostgreSQL",
    demo: "https://veterinaria-demo-lyart.vercel.app/",
  },
  {
    title: "Jira-Chill-Project",
    image: JiraChillImage,
    fullpage: JiraChillImage,
    description:
      "Aplicación de gestión de tareas inspirada en Jira con autenticación y CRUD completo.",
    technologies:
      "React • TypeScript • Node.js • PostgreSQL",
    github: "https://github.com/BrunoFredes/jira-chill-project",
    demo: "https://jira-chill-project.vercel.app/",
  },

  {
    title: "Landing Page",
    image: LandingPageImage,
    fullpage: lisfullpage,
    description:
      "Landing moderna enfocada en diseño responsive y experiencia de usuario.",
    technologies:
      "HTML • CSS • React",
    demo: "https://nutrition-landing-page-cyan.vercel.app/",
    github: "https://github.com/BrunoFredes/nutrition-landing-page"
  },

];

function ProjectsComponent() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedImage]);

  return (
    <>
      <section id="projects" className="projects">

        <h2>Proyectos</h2>

        <div className="section-line"></div>

        <div className="projects-grid">

          {projects.map((project) => (

            <div
              key={project.title}
              className="project-card"
            >

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                  onClick={() =>
                    project.fullpage &&
                    setSelectedImage(project.fullpage)
                  }
                />

              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <span>{project.technologies}</span>

                                
                <div className="project-buttons">

                  {project.github && (
                    <a
                      className="link-button"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      className="link-button"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Demo
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="project-status">
                      <span className="status-dot"></span>
                      En desarrollo
                    </span>
                  )}

                </div>


              </div>

            </div>

          ))}

        </div>

      </section>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Vista ampliada del proyecto"
            className="image-modal-content"
          />
        </div>
      )}

    </>
  );
}

export default ProjectsComponent;
