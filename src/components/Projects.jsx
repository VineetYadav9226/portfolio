import spotify from "../assets/spotify.png";
import employee from "../assets/employee.png";
import email from "../assets/email.png";

function Projects() {
  return (
    <section id="projects">

      <h2>My Projects</h2>

      <div className="projects-container">

        {/* Email Organizer */}
        <div className="project-card">

          <img src={email} alt="Email Organizer" />

          <h3>Automatic Email Organizer</h3>

          <p>
            AI-powered email organizer system built using
            React, Node.js and modern UI components.
          </p>

          <div className="project-links">

            <a
              href="https://github.com/vineet3562yadav"
              target="_blank"
              rel="noreferrer"
            >
              <button>GitHub</button>
            </a>

            <button>Live Demo</button>

          </div>

        </div>

        {/* Spotify Clone */}
        <div className="project-card">

          <img src={spotify} alt="Spotify Clone" />

          <h3>Spotify Clone</h3>

          <p>
            Modern Spotify-inspired music player built
            using HTML, CSS and JavaScript.
          </p>

          <div className="project-links">

            <a
              href="https://github.com/vineet3562yadav"
              target="_blank"
              rel="noreferrer"
            >
              <button>GitHub</button>
            </a>

            <button>Live Demo</button>

          </div>

        </div>

        {/* Employee Management */}
        <div className="project-card">

          <img src={employee} alt="Employee Management" />

          <h3>Employee Management System</h3>

          <p>
            Employee records management system built
            using React, MySQL and responsive UI design.
          </p>

          <div className="project-links">

            <a
              href="https://github.com/vineet3562yadav"
              target="_blank"
              rel="noreferrer"
            >
              <button>GitHub</button>
            </a>

            <button>Live Demo</button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;