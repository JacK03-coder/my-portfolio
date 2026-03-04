const Hero = () => {
  return (
    <section id="home" className="hero-card reveal">
      <div className="hero-copy">
        <p className="hero-role">Developing</p>
        <h1 className="hero-title">DEVELOPER</h1>
        <p className="hero-text">
          Hey, I am Jay. A developer currently in development mode — learning,
          building projects, and improving my skills Line by Line.
        </p>
        <p className="text-orange-300 font-sans"> 
          Learning today, debugging tomorrow.
        </p>
        <a href="#projects" className="hero-link">
          View Projects
          <span aria-hidden="true">&#8594;</span>
        </a>
      </div>

      <div className="hero-media">
        <img src="/myphoto.jpeg" alt="portrait" className="hero-photo" />
        <div className="ink-shadow" aria-hidden="true" />
      </div>
    </section>
  );
};

export default Hero;
