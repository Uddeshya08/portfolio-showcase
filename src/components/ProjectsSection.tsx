interface Project {
  name: string;
  category: string;
  stack?: string;
  url?: string;
  description?: string;
  theme: string;
  displayName: string;
}

const projects: Project[] = [
  {
    name: "Jardin Botanica",
    displayName: "Jardin\nBotanica",
    category: "E-commerce",
    stack: "Next.js / Medusa",
    url: "https://www.jardinbotanica.com",
    description: "A digital storefront bringing a botanical brand online.",
    theme: "botanica",
  },
  {
    name: "Dentheal",
    displayName: "dentheal.",
    category: "Website",
    url: "https://www.dentheals.com/",
    theme: "dentheal",
  },
  {
    name: "Mehrdubai",
    displayName: "MEHR\nDUBAI",
    category: "Website",
    url: "https://mehrdubai.com/",
    theme: "mehrdubai",
  },
  {
    name: "Rapidfire",
    displayName: "RAPID\nFIRE",
    category: "Interactive experience",
    stack: "No-code / Lovable",
    url: "https://rapidfire-game.lovable.app/",
    description: "A browser game exploring playful interactions and rapid product development.",
    theme: "rapidfire",
  },
];

function ProjectContent({ project }: { project: Project }) {
  return (
    <>
      <div className="work-poster" aria-hidden="true">
        <span className="work-poster-category">{project.category}</span>
        <span className="work-poster-title">{project.displayName}</span>
        <span className="work-poster-footer">
          <span>{project.stack || project.name}</span>
          {project.url && <span className="work-arrow">↗</span>}
        </span>
      </div>
      <div className="work-caption">
        <h3>{project.name}</h3>
        {project.url && <span className="work-link-label">Explore website ↗</span>}
      </div>
      {project.description && <p className="work-description">{project.description}</p>}
    </>
  );
}

export default function ProjectsSection() {
  return (
    <section id="work" className="portfolio-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2>Different worlds.<br />Same attention to detail.</h2>
        </div>
        <p>From digital storefronts to playful experiences.<br />A few projects I’ve helped bring to life.</p>
      </div>
      <div className="work-grid">
        {projects.map((project) => (
          <article className={`work-card work-${project.theme}`} key={project.name}>
            {project.url ? (
              <a
                className="work-card-link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Explore ${project.name} website (opens in a new tab)`}
              >
                <ProjectContent project={project} />
              </a>
            ) : (
              <ProjectContent project={project} />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
