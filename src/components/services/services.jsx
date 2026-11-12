import React from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Code2, ShoppingBag, Laptop, PenTool } from 'lucide-react';
import './services.css';
import Scramble from '../Scramble/Scramble.jsx';

const servicesData = [
  {
    icon: Code2,
    title: 'Sites Institucionais',
    description: 'Sites profissionais, responsivos e otimizados para atrair clientes.',
    tags: ['SEO', 'Responsivo', 'Rápido'],
  },
  {
    icon: ShoppingBag,
    title: 'Lojas Virtuais',
    description: 'E-commerces completos integrados com pagamento e frete.',
    tags: ['Pagamento', 'Frete', 'Painel'],
  },
  {
    icon: Laptop,
    title: 'Sistemas Web',
    description: 'Soluções personalizadas para automatizar e organizar seu negócio.',
    tags: ['Dashboards', 'APIs', 'Automação'],
  },
  {
    icon: PenTool,
    title: 'UI · UX Design',
    description: 'Interfaces modernas, intuitivas e focadas na melhor experiência do usuário.',
    tags: ['Figma', 'Protótipos', 'Design System'],
  },
];

// Card que inclina levemente seguindo o mouse, com a borda acendendo onde o cursor está
const ServiceCard = ({ icon: Icon, title, description, tags, index }) => {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18 });

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty('--x', `${px * 100}%`);
    e.currentTarget.style.setProperty('--y', `${py * 100}%`);
    if (!reduce) {
      ry.set((px - 0.5) * 10);
      rx.set(-(py - 0.5) * 10);
    }
  };

  const onPointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className="service-index" aria-hidden="true">0{index + 1}</span>
      <div className="service-icon-wrapper">
        <Icon size={32} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="service-tags" aria-label="Inclui">
        {tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </motion.article>
  );
};

const Services = () => {
  return (
    <section className="services-section" id="servicos">
      <div className="services-container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow"><Scramble text="serviços" /></span>
          <h2>O que eu faço</h2>
          <p>Soluções completas para o seu negócio crescer no digital — em Salvador e em todo o Brasil.</p>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
