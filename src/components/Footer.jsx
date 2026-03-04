const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer reveal">
      <p className="site-footer-brand">JacK </p>
      <p className="site-footer-copy">© {year} All rights reserved.</p>
      <div className="site-footer-links">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Connect</a>
      </div>
    </footer>
  )
}

export default Footer
