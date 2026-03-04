const achievements = [
  "Built and deployed Frotend,Backend and Full-Stack Projects.",
  "Integrated APIs and databases for end-to-end product delivery.",
];

const knownTech = [
  "HTML",
  "CSS",
  "JavaScript",
  "Java",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Git",
];

const techIUse = [
  "VS Code",
  "Postman",
  "Vite",
  "GitHub",
  "Render",
  "Vercel",
  "Mongoose",
  "chatgpt",
  "AI tools",
];

const About = () => {
  return (
    <section id="about" className="process-layout about-enhanced reveal">
      <article className="process-card process-light about-panel">
        <h2>About Me.ee..eee...</h2>
        <p className="about-intro">
          Hey, I am Jay. I am a developer who enjoys building applications and
          exploring new technologies. I love creating projects and using modern
          technologies like AI and other tools while continuously experimenting
          and expanding my skills.
        </p>
      </article>

      <article className="process-card process-dark about-panel">
        <p className="tiny-label"></p>
        <h2>What I Have Done!</h2>
        <ul className="about-list">
          {achievements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="process-card process-mini about-panel">
        <p className="tiny-label">Known Tech</p>
        <div className="about-tags">
          {knownTech.map((tech) => (
            <span key={tech} className="about-tag">
              {tech}
            </span>
          ))}
        </div>
      </article>

      <article className="process-card process-light about-panel">
        <p className="tiny-label">Tech I Use</p>
        <h2>Daily Tools</h2>
        <div className="about-tags">
          {techIUse.map((tool) => (
            <span key={tool} className="about-tag">
              {tool}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
};

export default About;
