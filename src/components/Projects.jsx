import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="project-list">
        {PROJECTS.map(({ title, description, technologies }) => (
          <li className="project-entry" key={title}>
            <h3>{title}</h3>
            <p className="description">{description}</p>
            <p className="technologies">{technologies.join(' · ')}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
