import {
  BriefcaseBusiness,
  CheckCircle2
} from "lucide-react";

import { motion } from "framer-motion";

function Experience() {
  return (
    <section
      id="experience"
      className="section"
    >

      <div className="section-number">
        03 / EXPERIENCE
      </div>

      <h2 className="large-heading">
        Where I started <span>building.</span>
      </h2>

      {/* CODEX TECHNO INTERNSHIP */}

      <motion.article
        className="experience-card"

        initial={{
          opacity: 0,
          y: 30
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        viewport={{
          once: true
        }}
      >

        <div className="experience-icon">
          <BriefcaseBusiness />
        </div>

        <div>

          <div className="experience-top">

            <span>
              JUL 2025 — SEP 2025
            </span>

            <b>
              INTERNSHIP
            </b>

          </div>

          <h3>
            Python Programming Intern
          </h3>

          <h4>
            Codex Techno
          </h4>

          <ul>

            <li>
              <CheckCircle2 />
              Completed an AICTE-approved
              Python Programming internship.
            </li>

            <li>
              <CheckCircle2 />
              Worked with variables, loops,
              functions, OOP and file handling.
            </li>

            <li>
              <CheckCircle2 />
              Applied debugging techniques
              and developed practical Python
              assignments.
            </li>

          </ul>

        </div>

      </motion.article>


      {/* PENTAGON SPACE PROFESSIONAL TRAINING */}

      <motion.article
        className="experience-card"

        initial={{
          opacity: 0,
          y: 30
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        viewport={{
          once: true
        }}

        transition={{
          delay: 0.1
        }}
      >

        <div className="experience-icon">
          <BriefcaseBusiness />
        </div>

        <div className="training-details">

          <div className="experience-top">

            <span>
              JUL 2026 — DEC 2026
            </span>

            <b>
              PROFESSIONAL TRAINING
            </b>

          </div>

          <h3>
            Python Full Stack Development Trainee
          </h3>

          <h4>
            Pentagon Space
          </h4>

          <p className="training-description">
            Completed professional training in Python Full Stack
            Development at Pentagon Space, gaining practical
            knowledge of front-end and back-end web technologies.
            Developed Python programming skills, worked with SQL
            for database creation and data management, and used
            HTML5 and CSS3 to build structured and responsive web
            pages. Practised JavaScript to implement interactive
            functionality and learned Django for developing dynamic,
            database-driven web applications.
          </p>

          <p className="training-description">
            Strengthened problem-solving and debugging skills
            through hands-on coding exercises, practical assignments,
            and application development tasks. Gained an understanding
            of the full-stack development workflow, including user
            interface development, server-side logic, database
            integration, and application testing.
          </p>

          <ul className="training-skills">

            {[
              "Python",
              "SQL",
              "HTML5",
              "CSS3",
              "JavaScript",
              "Django",
              "Full Stack Development",
              "Reast.js",
              "Problem Solving"
            ].map((skill) => (

              <li key={skill}>
                <CheckCircle2 />
                <span>{skill}</span>
              </li>

            ))}

          </ul>

        </div>

      </motion.article>

    </section>
  );
}

export default Experience;