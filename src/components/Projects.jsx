
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Personalized Financial Advisory System",
      desc: "ML-based advisory system using Python, Flask, Pandas, NumPy and Scikit-learn for personalized recommendations.",
      tag: "Machine Learning",
      link: "https://github.com/22wh5a0409/Personalized-Financial-Advisory",
      linkText: "View on GitHub",
      type: "github",
    },
    {
      title: "Loan Analysis Dashboard",
      desc: "Interactive Power BI dashboard to visualize loan distribution, defaults and high-risk customers.",
      tag: "Data Analysis",
      link: "https://github.com/22wh5a0409/-Power-BI-Loan-Analysis-Dashboard",
      linkText: "View on GitHub",
      type: "github",
    },
    {
      title: "SIW Antenna for THz Applications",
      desc: "Substrate Integrated Waveguide antenna design for next-generation 6G/THz applications.",
      tag: "Antennas",
      link: "/projects/siw-antenna.pdf",
      linkText: "View Project PDF",
      type: "pdf",
    },
    {
      title: "Flexible Multi-Band Antenna",
      desc: "Bio-inspired flexible antenna design for satellite communication, SAR imaging and 5.5G studies.",
      tag: "Antennas",
      link: "/projects/flexible-antenna.pdf",
      linkText: "View Project PDF",
      type: "pdf",
    },
  ];

  return (
    <section id="projects" className="projects-section">

      <div className="projects-container">

        {/* SECTION TITLE */}

        <h2 className="projects-title">
          Projects<span>.</span>
        </h2>

        {/* PROJECT CARDS */}

        <div className="projects-grid">

          {projects.map((project) => (

            <article
              key={project.title}
              className="project-card"
            >

              {/* PROJECT CATEGORY */}

              <div className="project-tag">
                {project.tag}
              </div>

              {/* PROJECT TITLE */}

              <h3 className="project-name">
                {project.title}
              </h3>

              {/* PROJECT DESCRIPTION */}

              <p className="project-description">
                {project.desc}
              </p>

              {/* PROJECT LINK - SHOW ON HOVER */}

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label={`${project.linkText}: ${project.title}`}
              >

                {project.type === "github" ? (
                  <>
                    <span className="project-icon">⌘</span>
                    {project.linkText}
                    <span>↗</span>
                  </>
                ) : (
                  <>
                    <span className="project-icon">📄</span>
                    {project.linkText}
                    <span>↗</span>
                  </>
                )}

              </a>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
