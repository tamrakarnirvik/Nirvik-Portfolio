import { useEffect } from "react";
import {
  ExternalLink,
  MapPin,
} from "lucide-react";

import "./Projects.css";

function Projects() {
  useEffect(() => {
    const revealElements =
      document.querySelectorAll(".projects-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const projects = [
    {
      number: "01",
      title: "Kapada Sahayog",
      category: "FULL STACK WEB APPLICATION",
      description:
        "A web application for managing cloth donations, connecting donors with cloth banks, and keeping track of donation requests.",
      technologies: ["Django", "Python", "SQLite", "HTML", "CSS", "JS"],
      link: "/projects/kapada-sahayog",
    },
    {
      number: "02",
      title: "E-Commerce Management",
      category: "E-COMMERCE",
      description:
        "Worked on Product Management, Digital Marketing, Search Engine Optimization (SEO), website content, and day-to-day operations for an online authentic handicraft store.",
      technologies: ["WordPress", "WooCommerce", "SEO", "Canva"],
      link: "/projects/e-commerce",
    },
    {
      number: "03",
      title: "Order Readiness Dashboard",
      category: "DATA ANALYTICS",
      description:
        "Explore five sample orders by priority to see how many units are ready and where the largest shortfall sits.",
      technologies: ["Next.js", "TypeScript", "React"],
      link: "/projects/order-readiness",
    },
  ];

  return (
    <div className="projects-page">


      <main className="projects-page-main">

        <div className="projects-heading-layout">

  <div className="projects-page-heading projects-reveal">
    <span>01 / PROJECTS</span>

    <h1>
      <span>Projects</span>
      <em>I've worked on.</em>
    </h1>

    <p>
      A selection of projects I've worked on across web development,
      e-commerce, and data analytics.
    </p>
  </div>

  <div className="project-id-card projects-reveal">
    
    <div className="id-card-top">
      <span>NT</span>
      <small>PORTFOLIO / 2026</small>
    </div>

    <div className="id-card-profile">
      <div className="id-avatar">
        NT
      </div>

      <div>
        <h2>Nirvik Tamrakar</h2>
        <p>Developer × Data</p>
      </div>
    </div>

    <div className="id-card-divider"></div>

    <div className="id-card-details">
      <div>
        <span>FOCUS</span>
        <strong>Web & Analytics</strong>
      </div>

      <div>
        <span>LOCATION</span>
        <strong>
          <MapPin size={13} />
          Kathmandu, Nepal
        </strong>
      </div>
    </div>

    <div className="id-card-status">
      <span></span>
      Open to opportunities
    </div>

  </div>

</div>

        <div className="projects-page-list">

          {projects.map((project, index) => (
            <article
              className="projects-page-card projects-reveal"
              key={project.number}
              style={{
                "--delay": `${index * 100}ms`,
              }}
            >
              <div className="projects-page-number">
                {project.number}
              </div>

              <div className="projects-page-info">

                <span className="projects-page-category">
                  {project.category}
                </span>

                <h2><a href={project.link}>{project.title}</a></h2>

                <p>{project.description}</p>

                <div className="projects-page-technologies">
                  {project.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}
                </div>

              </div>

              <a
                href={project.link}
                className="projects-page-link"
                aria-label={`Open ${project.title}`}
              >
                <ExternalLink size={19} />
              </a>

            </article>
          ))}

        </div>
      </main>
    </div>
  );
}


export default Projects;