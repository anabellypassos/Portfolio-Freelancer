import React from 'react';
import { useI18n } from '../../i18n/index.jsx';
import './TechStack.css';

// A lista de ferramentas fica nos dicionários (src/i18n), em "stack.items".
// Ela é repetida 4x e a faixa anda metade do caminho:
// assim o loop é contínuo, sem "pulo", mesmo em telas bem largas.
const COPIES = 4;

const Row = ({ items, hidden }) => (
  <ul className="stack-row" aria-hidden={hidden || undefined}>
    {items.map((item) => (
      <li key={item}>
        <span className="stack-bullet" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

const TechStack = () => {
  const { t } = useI18n();
  const items = t('stack.items');
  return (
    <section className="stack-strip" aria-label={t('stack.aria')}>
      <span className="stack-label">{t('stack.label')}</span>
      <div className="stack-viewport">
        <div className="stack-track">
          {Array.from({ length: COPIES }, (_, i) => (
            <Row key={i} items={items} hidden={i > 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
