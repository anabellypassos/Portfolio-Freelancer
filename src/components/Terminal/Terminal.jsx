import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import './Terminal.css';

// Edite as linhas à vontade: "cmd" é digitado, "out" aparece como resposta
const LINES = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Anabelly Passos — dev & designer UI · UX' },
  { type: 'cmd', text: 'cat stack.txt' },
  { type: 'out', text: 'React · Node.js · Figma · React Native' },
  { type: 'cmd', text: 'echo $FOCO' },
  { type: 'out', text: 'sites rápidos que viram clientes' },
];

const PROMPT = 'anabelly@salvador:~$';

const Terminal = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();
  // quantas linhas já apareceram e quantos caracteres da linha atual
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setLine(LINES.length);
      return;
    }
    if (line >= LINES.length) return;

    const current = LINES[line];
    let t;
    if (current.type === 'cmd' && chars < current.text.length) {
      t = setTimeout(() => setChars((c) => c + 1), 55 + Math.random() * 60);
    } else {
      t = setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, current.type === 'cmd' ? 350 : 650);
    }
    return () => clearTimeout(t);
  }, [inView, reduce, line, chars]);

  const done = line >= LINES.length;

  return (
    <div className="terminal" ref={ref}>
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="terminal-title">zsh — anabelly</span>
      </div>

      {/* Texto completo para leitores de tela */}
      <p className="sr-only">
        {LINES.map((l) => (l.type === 'cmd' ? `Comando: ${l.text}. ` : `Resposta: ${l.text}. `))}
      </p>

      <div className="terminal-body" aria-hidden="true">
        {LINES.map((l, i) => {
          if (i > line) return null;
          const visible = i < line ? l.text : l.type === 'cmd' ? l.text.slice(0, chars) : '';
          if (l.type === 'out') {
            return i < line ? <div className="t-out" key={i}>{visible}</div> : null;
          }
          return (
            <div className="t-line" key={i}>
              <span className="t-prompt">{PROMPT}</span> <span className="t-cmd">{visible}</span>
              {i === line && <span className="t-caret" />}
            </div>
          );
        })}
        {done && (
          <div className="t-line">
            <span className="t-prompt">{PROMPT}</span> <span className="t-caret" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
