import React from 'react';
import './TechStack.css';

// Edite a lista com as ferramentas que você usa no dia a dia
const stack = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'Flutter',
  'React Native',
  'Vite',
  'Banco de dados',
  'Figma',
  'UI · UX',
  'Framer Motion',
  'APIs REST',
  'SEO técnico',
  'Vercel',
  'Git',
];

// A lista é repetida 4x e a faixa anda metade do caminho:
// assim o loop é contínuo, sem "pulo", mesmo em telas bem largas.
const COPIES = 4;

const Row = ({ hidden }) => (
  <ul className="stack-row" aria-hidden={hidden || undefined}>
    {stack.map((item) => (
      <li key={item}>
        <span className="stack-bullet" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

const TechStack = () => (
  <section className="stack-strip" aria-label="Tecnologias que uso">
    <span className="stack-label">// stack</span>
    <div className="stack-viewport">
      <div className="stack-track">
        {Array.from({ length: COPIES }, (_, i) => (
          <Row key={i} hidden={i > 0} />
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
