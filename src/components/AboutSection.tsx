import {
  ArrowRight,
  BrainCircuit,
  CloudCog,
  Compass,
  HeartHandshake,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import {
  CLIENTS,
  LIVE_PROJECT_COUNT,
  PROCESS_STEPS,
  PROFESSIONAL_VALUES,
  PROFILE,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  type ProjectItem,
} from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

const VALUE_ICONS = {
  compass: Compass,
  handshake: HeartHandshake,
  shield: ShieldCheck,
  progress: TrendingUp,
};

const SERVICE_ICONS = {
  ai: BrainCircuit,
  web: MonitorSmartphone,
  mobile: Smartphone,
  cloud: CloudCog,
};

// Close-up product screens for the hero, back to front.
const HERO_SCREENS = [
  { id: "microbelab", image: "/images/projects/microbelab-screen.jpg" },
  { id: "modinsclinic", image: "/images/projects/modinsclinic-screen.jpg" },
].flatMap(({ id, image }) => {
  const project = PROJECTS.find((item) => item.id === id);
  return project ? [{ project, image }] : [];
});

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

interface AboutSectionProps {
  active: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

export default function AboutSection({
  active,
  onOpenProject,
}: AboutSectionProps) {
  return (
    <article hidden={!active}>
      <header className="hero">
        <h2>{PROFILE.headline}</h2>

        <div className="hero-main">
          <div>
            <p>{PROFILE.intro}</p>
            <div className="button-row">
              <a href="#contact" className="button button-primary">
                Start a project
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#portfolio" className="button">
                See my work
              </a>
            </div>
          </div>

          <div className="hero-screens">
            {HERO_SCREENS.map(({ project, image }) => (
              <button
                type="button"
                key={project.id}
                aria-haspopup="dialog"
                aria-label={`View ${project.title} details`}
                onClick={() => onOpenProject(project)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <dl className="facts">
          <div>
            <dt>Years building software</dt>
            <dd>6+</dd>
          </div>
          <div>
            <dt>Live projects to explore</dt>
            <dd>{LIVE_PROJECT_COUNT}</dd>
          </div>
          <div>
            <dt>Nigeria, Qatar and the UK</dt>
            <dd>3 countries</dd>
          </div>
        </dl>
      </header>

      <section>
        <div className="section-head">
          <h3>Selected work</h3>
          <a href="#portfolio" className="text-link">
            All projects
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
        <ul className="project-grid project-grid-featured">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
            />
          ))}
        </ul>
      </section>

      <section>
        <h3>What I can do for you</h3>
        <ul className="services">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <li key={service.title}>
                <Icon size={26} aria-hidden="true" />
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <p className="muted">{service.stack}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h3>How we&apos;ll work together</h3>
        <ol className="process">
          {PROCESS_STEPS.map((step) => (
            <li key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3>What clients and colleagues say</h3>
        <ul className="testimonials">
          {TESTIMONIALS.map((item) => (
            <li key={item.id}>
              <figure>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <time dateTime={item.dateTime}>{item.date}</time>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>A little about me</h3>
        <div className="prose">
          {PROFILE.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="values">
          {PROFESSIONAL_VALUES.map((value) => {
            const Icon = VALUE_ICONS[value.icon];
            return (
              <li key={value.id}>
                <Icon size={21} aria-hidden="true" />
                <div>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h3>Organisations I&apos;ve worked with</h3>
        <ul className="clients">
          {CLIENTS.map((client) => {
            const logo = (
              <img src={client.logo} alt={client.name} loading="lazy" />
            );
            return (
              <li
                key={client.name}
                className={client.darkTile ? "dark-tile" : undefined}
              >
                {client.url ? (
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {logo}
                  </a>
                ) : (
                  logo
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="closing">
        <div>
          <h3>Have something in mind?</h3>
          <p>
            A rough idea is enough. Tell me the problem and we&apos;ll shape the
            solution together.
          </p>
        </div>
        <a href="#contact" className="button button-primary">
          Start a project
        </a>
      </section>
    </article>
  );
}
