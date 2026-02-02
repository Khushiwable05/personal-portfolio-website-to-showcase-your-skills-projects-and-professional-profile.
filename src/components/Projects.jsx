const projectsData = [
  {
    title: "Instagram Fake Account Detection",
    description: "Detects fake Instagram accounts using ML and behavioral analysis.",
    tech: "Python, ML, React",
    github: "#",
    live: "#"
  },
  {
    title: "Personal Portfolio Website",
    description: "Showcases my skills, projects, and professional profile for internships.",
    tech: "React, CSS, JavaScript",
    github: "#",
    live: "#"
  },
  {
    title: "Smart Bus Attendance System",
    description: "Automatically tracks attendance using image recognition.",
    tech: "React, Node.js, Python",
    github: "#",
    live: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Tech:</strong> {project.tech}</p>
            <div className="project-links">
              <a href={project.github} target="_blank">GitHub</a>
              <a href={project.live} target="_blank">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
