import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  SKILL_GROUPS,
  type TimelineEntry,
} from "@/data/portfolio";

interface ResumeSectionProps {
  active: boolean;
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="timeline">
      {entries.map((item) => (
        <li key={`${item.title}-${item.period}`}>
          <p className="timeline-period">{item.period}</p>
          <div>
            <h4>{item.title}</h4>
            {item.organization && <p className="muted">{item.organization}</p>}
            {item.detail && (
              <p>
                {item.label && <strong>{item.label} </strong>}
                {item.detail}
              </p>
            )}
            {item.highlights && (
              <ul className="bullets">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ResumeSection({ active }: ResumeSectionProps) {
  return (
    <article hidden={!active}>
      <header className="page-header">
        <h2>Experience you can build on</h2>
        <p>
          Technical leadership, hands-on engineering and security teaching,
          across healthcare, education and enterprise.
        </p>
      </header>

      <section>
        <h3>Work experience</h3>
        <Timeline entries={EXPERIENCE} />
      </section>

      <section>
        <h3>Technical skills</h3>
        <dl className="skills">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <dt>{group.category}</dt>
              <dd>
                <ul className="tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3>Education</h3>
        <Timeline entries={EDUCATION} />
      </section>

      <section>
        <h3>Certifications &amp; training</h3>
        <Timeline
          entries={CERTIFICATIONS.map((cert) => ({
            title: cert.title,
            organization: cert.issuer,
            period: cert.year,
          }))}
        />
      </section>
    </article>
  );
}
