export default function HeroSection() {
  return (
    <section id="top" className="portfolio-hero">
      <div className="hero-intro">
        <span className="eyebrow">Uddeshya Sharma · Product Developer</span>
        <span className="hero-location">Development & business analysis</span>
      </div>
      <h1>Thoughtful code.<br /><span>Real-world impact.</span></h1>
      <div className="hero-summary">
        <p>I turn complex requirements into intuitive web products. From the first user journey to the systems behind it.</p>
        <div className="hero-actions">
          <a className="button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#contact">Let’s talk ↗</a>
        </div>
      </div>
      <div className="hero-footnote">
        <span>Product thinking. End-to-end engineering.</span>
        <a href="#work" aria-label="Scroll to selected work">Scroll to explore ↓</a>
      </div>
    </section>
  );
}
