const skills = [
  { title: "React & Next.js", description: "Dynamic, component-driven user interfaces", group: "Frontend" },
  { title: "Java & Angular", description: "Frontend and backend enterprise solutions", group: "Enterprise" },
  { title: "TypeScript", description: "Type-safe code for maintainable applications", group: "Languages" },
  { title: "PostgreSQL & MongoDB", description: "Relational and document database design", group: "Data" },
  { title: "Cloud & DevOps", description: "AWS, Docker, CI/CD pipelines", group: "Infrastructure" },
  { title: "REST & GraphQL", description: "Clean, well-documented API architecture", group: "Integration" },
  { title: "UI/UX Design", description: "Interfaces built with Tailwind & Figma", group: "Experience" },
  { title: "Product Development", description: "End-to-end product delivery and quality-driven launches", group: "Delivery" },
];

export default function SkillsSection() {
  return (
    <section id="services" className="expertise-section">
      <div className="expertise-heading">
        <div>
          <span className="eyebrow">Expertise & tools</span>
          <h2>Across the stack.<br /><span>Into the details.</span></h2>
        </div>
        <p>Business requirements, user experience, and the engineering that connects them.</p>
      </div>
      <div className="expertise-grid">
        {skills.map((skill) => (
          <div className="expertise-card" key={skill.title}>
            <span className="expertise-category">{skill.group}</span>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
