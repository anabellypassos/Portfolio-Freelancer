import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import imgPsicologa from '../../assets/projects/proj-psicologa.webp';
import imgNutricionista from '../../assets/projects/proj-nutricionista.webp';
import imgAdvocacia from '../../assets/projects/proj-advocacia.webp';
import imgDentista from '../../assets/projects/proj-sorriso.webp';
import imgOffice from '../../assets/projects/proj-office.webp';
import imgClinica from '../../assets/projects/proj-arco.webp';
import imgDashboard from '../../assets/projects/proj-dashboard.webp';
import './portfolio.css';
import Scramble from '../Scramble/Scramble.jsx';

const projectLandingPage = [
  {
    image: imgPsicologa,
    category: 'Psicologia',
    title: 'Landing Page Psicóloga',
    link: 'https://landingpage-psicologa-one.vercel.app/',
  },
  {
    image: imgNutricionista,
    category: 'Nutricionista',
    title: 'Landing Page Nutricionista',
    link: 'https://landing-page-nutricionista-nu.vercel.app/',
  },
];

const projectsData = [
  {
    image: imgAdvocacia,
    category: 'Site Institucional',
    title: 'Advocacia',
    link: 'https://site-advocacia2.vercel.app/',
  },
  {
    image: imgDentista,
    category: 'E-commerce',
    title: 'Site Odontológico',
    link: 'https://clinica-sorriso-sable.vercel.app/',
  },
  {
    image: imgOffice,
    category: 'Sistema Web',
    title: 'Organizador de tarefas e editor de textos com IA',
    link: 'https://office-magic.vercel.app/',
  },
  {
    image: imgClinica,
    category: 'Site Institucional',
    title: 'Clínica Odontológica',
    link: 'https://arco-odontologia.vercel.app/',
  },
  {
    image: imgDashboard,
    category: 'Dashboard',
    title: 'Dashboard Corporativo Real-time',
    link: 'https://pulse-admin-whrw.vercel.app/',
  },
];

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

// Card em formato de "janela de navegador" mostrando o endereço real do projeto
const ProjectCard = ({ project, index }) => (
  <motion.a
    className="project-card"
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${project.title} (${project.category}) — abrir o projeto em nova aba`}
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    whileHover={{ y: -6 }}
  >
    <div className="browser-bar" aria-hidden="true">
      <span className="browser-dots"><i /><i /><i /></span>
      <span className="browser-url">{hostOf(project.link)}</span>
    </div>
    <div className="project-thumb">
      <img
        src={project.image}
        alt={`Prévia do projeto ${project.title}`}
        className="project-image"
        loading="lazy"
        decoding="async"
      />
      <span className="project-live" aria-hidden="true">
        Ver ao vivo <ArrowUpRight size={16} />
      </span>
    </div>
    <div className="project-info">
      <span className="project-category">{project.category}</span>
      <h4 className="project-title">{project.title}</h4>
    </div>
  </motion.a>
);

const Portfolio = () => {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">
        <motion.div
          className="portfolio-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="eyebrow"><Scramble text="portfólio" /></span>
            <h2>Projetos em destaque</h2>
            <p>Alguns trabalhos que geraram resultados incríveis.</p>
          </div>
        </motion.div>

        <h3 className="portfolio-group">
          Landing pages <span className="portfolio-count">{String(projectLandingPage.length).padStart(2, '0')}</span>
        </h3>
        <div className="projects-grid">
          {projectLandingPage.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.link} />
          ))}
        </div>

        <h3 className="portfolio-group">
          Sites e sistemas <span className="portfolio-count">{String(projectsData.length).padStart(2, '0')}</span>
        </h3>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.link} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
