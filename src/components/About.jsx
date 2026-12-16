const skills = [
  ['Languages', 'C++, Python, JavaScript, TypeScript, Java, SystemVerilog, SQL, HTML and CSS'],
  ['Frameworks', 'React, Next.js, Node.js, Express.js, FastAPI, Spring Boot and Tailwind CSS'],
  ['Tools', 'Git, GitHub, Postman, VS Code, MongoDB, PostgreSQL and AWS EC2'],
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <div>
        <p className="description about-copy">
          My interests include low-level systems programming, low latency C++
          and operating systems. I thoroughly enjoy music and also spent a few years teaching guitar.
        </p>
        <dl className="skills">
          {skills.map(([label, values]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{values}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
