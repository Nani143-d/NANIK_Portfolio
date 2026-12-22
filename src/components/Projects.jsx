import {
  ArrowUpRight,
  Github,
  CheckCircle2
} from "lucide-react";

import { motion } from "framer-motion";

const projects = [
  {
    number: "01",

    category: "FULL STACK • WEB DEVELOPMENT",

    title: "My Village Hub",

    image: `${import.meta.env.BASE_URL}images/village-connect.jpg`,

    description:
      "Village Connect is a local service connection platform designed to help villagers find and connect with nearby service providers within a 20 km radius. It makes accessing essential village services easier through a simple and convenient digital platform.",

    points: [
      "Connects users with nearby service providers for essential village services.",
      "Supports services such as tractor rental, JCB, agricultural labour, electricians, plumbing, transportation and more.",
      "Allows users to select services and provide work details, preferred date, time and location.",
      "Helps local service providers connect with customers and find service opportunities."
    ],

    technologies: [
      "Python",
      "Django",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SQL",
      "Bootstrap"
    ],

    projectLink:
      "https://village-connect-imte.onrender.com",

    githubLink: "https://github.com/Nani143-d/Village_Connect"
  },

  {
    number: "02",

    category: "DATA ANALYTICS",

    title:
      "IPL Match & Player Performance Analysis",

    image: `${import.meta.env.BASE_URL}images/ipl-project.jpg`,

    description:
      "A data analytics project analyzing historical IPL data to identify player, team, venue and season performance trends.",

    points: [
      "Analyzed historical IPL datasets covering 900+ matches and millions of ball-by-ball records.",
      "Performed data cleaning, preprocessing and exploratory data analysis.",
      "Created Power BI dashboards for team wins, player statistics, venue performance and season trends."
    ],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Power BI"
    ],

    projectLink:
      "https://ipl-pulse-dashboard.streamlit.app/",

    githubLink:
      "https://github.com/Nani143-d/IPL-Data-Analysis"
  }
];

function Projects() {
  return (
    <section
      id="projects"
      className="section"
    >

      <div className="section-number">
        04 / PROJECTS
      </div>

      <div className="section-title-row">

        <div>

          <h2>
            Selected <span>Work.</span>
          </h2>

          <p>
            Projects from my resume.
          </p>

        </div>

      </div>

      <div className="projects-list">

        {projects.map(
          (project, index) => (

            <motion.article
              key={project.title}
              className="project-card"

              initial={{
                opacity: 0,
                y: 35
              }}

              whileInView={{
                opacity: 1,
                y: 0
              }}

              viewport={{
                once: true
              }}

              transition={{
                delay: index * 0.1
              }}
            >

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

                <div className="project-number">
                  {project.number}
                </div>

              </div>

              <div className="project-content">

                <div className="project-meta">
                  <span>
                    {project.category}
                  </span>
                </div>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <ul>

                  {project.points.map(
                    (point) => (

                      <li key={point}>

                        <CheckCircle2 />

                        {point}

                      </li>

                    )
                  )}

                </ul>

                <div className="technology-list">

                  {project.technologies.map(
                    (tech) => (
                      <span key={tech}>
                        {tech}
                      </span>
                    )
                  )}

                </div>

                <div className="project-buttons">

                  <a
                    href={project.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button primary"
                  >
                    View Project
                    <ArrowUpRight size={16} />
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button secondary"
                  >
                    <Github size={16} />
                    GitHub
                  </a>

                </div>

              </div>

            </motion.article>

          )
        )}

      </div>

    </section>
  );
}

export default Projects;