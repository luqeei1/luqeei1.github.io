import { EXPERIENCES } from '../constants';

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ul className="experience-list">
        {EXPERIENCES.map(({ company, role, year, description, technologies }) => (
          <li className="experience-entry" key={company}>
            <div className="entry-heading">
              <h3>{company}</h3>
              <p className="date">{year}</p>
            </div>
            <p className="role">{role}</p>
            <p className="description">{description}</p>
            {technologies.length > 0 && <p className="technologies">{technologies.join(' · ')}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
