const projects = [
  {
    title: "Quick-Bite",
    summary:
      "Quick-Bite is a food discovery and ordering application that lets users watch short food reels and instantly order the dish shown in the video. The app focuses on making food exploration more interactive and engaging through video-based discovery..",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "ImageKit",
      "Razorpay (test mode)",
    ],
    link: "https://food-app-jf6r.vercel.app/",
  },
  {
    title: "What To Do",
    summary:
      "What To Do is a productivity and task management application that helps users organize daily tasks and track their progress visually. The app provides charts to monitor productivity and awards badges based on completed tasks, encouraging consistency and better time management.",
    tech: ["React", "Tailwind CSS", "Recharts", "Syncfusion"],
    link: "",
  },
  {
    title: "Movie Search Engine",
    summary:
      "A movie search application that allows users to find movies, view details, and explore trending content. The app uses a movie database API to fetch movie information and stores search activity to display trending movies, creating a more dynamic user experience.",
    tech: ["React", "Tailwind CSS", "TheMovieDB API", "Appwrite"],
    link: "",
  },

  {
    title: "Airbnb Clone",
    summary:
      "A simplified Airbnb clone that allows users to browse available homes and manage property listings. The application demonstrates basic CRUD functionality by enabling users to add, view, and delete listings while learning how frontend and backend systems communicate in a full-stack application.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas"],
    link: "",
  },

  {
    title: "Practice Projects",
    summary:
      "A collection of smaller projects built during the learning phase to strengthen frontend and JavaScript fundamentals. These include Amazon and Netflix clones, Tic Tac Toe, Rock Paper Scissors, Currency Converter, and Calculator, focusing on layout design, DOM manipulation, and interactive user interfaces.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "",
  },

   {
    title: "The Portfoilio itself",
    summary:
      "The Portfoilio is itself as you all know now created by me Using React and Tailwind CSS and with the help ofAI.",
    tech: ["react", "Tailwind CSS", "AI"],
    link: "",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="works-card reveal">
      <div>
        <p className="tiny-label">Codebase</p>
        <h2>Projects</h2>
      </div>

      <div className="works-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>

            <div className="project-tech">
              <span>Tech Used:</span>
              <div className="project-tech-tags">
                {project.tech.map((stack) => (
                  <span key={stack} className="project-tech-tag">
                    {stack}
                  </span>
                ))}
              </div>
              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                View Project
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
