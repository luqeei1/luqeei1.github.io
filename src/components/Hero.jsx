import { useEffect, useState } from 'react';
import CV from './CV';
import { CONTACT } from '../constants';

const name = 'Akarsh Gopalam';
const description = 'I study Electronic and Information Engineering at Imperial College London. ';
const totalCharacters = name.length + description.length;
const reducedMotion = '(prefers-reduced-motion: reduce)';

function TypewriterText({ text, count, typing }) {
  if (count >= text.length) return text;

  return (
    <>
      <span className="typewriter-accessible">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {typing && <span className="typing-cursor">|</span>}
        <span className="typing-remainder">{text.slice(count)}</span>
      </span>
    </>
  );
}

export default function Hero({ ref }) {
  const [typed, setTyped] = useState(() =>
    window.matchMedia(reducedMotion).matches ? totalCharacters : 0
  );

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    if (preference.matches) return;

    let characters = 0;
    let timeout;

    function typeNext() {
      characters += 1;
      setTyped(characters);

      if (characters < totalCharacters) {
        const delay = characters < name.length ? 65 : 21;
        timeout = window.setTimeout(typeNext, characters === name.length ? 180 : delay);
      }
    }

    function finishIfReduced(event) {
      if (event.matches) {
        window.clearTimeout(timeout);
        setTyped(totalCharacters);
      }
    }

    timeout = window.setTimeout(typeNext, 120);
    preference.addEventListener('change', finishIfReduced);

    return () => {
      window.clearTimeout(timeout);
      preference.removeEventListener('change', finishIfReduced);
    };
  }, []);

  return (
    <section className="intro" ref={ref} aria-labelledby="name">
      <h1 id="name">
        <TypewriterText text={name} count={typed} typing={typed < name.length} />
      </h1>
      <div className="intro-body">
        <p className="intro-copy">
          <TypewriterText
            text={description}
            count={Math.max(0, typed - name.length)}
            typing={typed >= name.length && typed < totalCharacters}
          />
        </p>
        <ul className="profile-links" aria-label="Profiles and CV">
          <li><a href={CONTACT.github}>GitHub <span aria-hidden="true">↗</span></a></li>
          <li><a href={CONTACT.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a></li>
          <li><CV /></li>
        </ul>
      </div>
    </section>
  );
}
