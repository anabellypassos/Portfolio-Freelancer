import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import imgPsicologa from '../../assets/projects/proj-psicologa.webp';
import imgPsicologaSm from '../../assets/projects/proj-psicologa-sm.webp';
import imgNutricionista from '../../assets/projects/proj-nutricionista.webp';
import imgNutricionistaSm from '../../assets/projects/proj-nutricionista-sm.webp';
import imgAdvocacia from '../../assets/projects/proj-advocacia.webp';
import imgAdvocaciaSm from '../../assets/projects/proj-advocacia-sm.webp';
import imgDentista from '../../assets/projects/proj-sorriso.webp';
import imgDentistaSm from '../../assets/projects/proj-sorriso-sm.webp';
import imgOffice from '../../assets/projects/proj-office.webp';
import imgOfficeSm from '../../assets/projects/proj-office-sm.webp';
import imgClinica from '../../assets/projects/proj-arco.webp';
import imgClinicaSm from '../../assets/projects/proj-arco-sm.webp';
import imgDashboard from '../../assets/projects/proj-dashboard.webp';
import imgDashboardSm from '../../assets/projects/proj-dashboard-sm.webp';
import imgSissi from '../../assets/projects/proj-sissi.webp';
import imgSissiSm from '../../assets/projects/proj-sissi-sm.webp';
import { useI18n } from '../../i18n/index.jsx';
import './portfolio.css';

const projectLandingPage = [
  {
    key: 'psicologa',
    image: imgPsicologa,
    imageSm: imgPsicologaSm,
    link: 'https://landingpage-psicologa-one.vercel.app/',
  },
  {
    key: 'nutricionista',
    image: imgNutricionista,
    imageSm: imgNutricionistaSm,
    link: 'https://landing-page-nutricionista-nu.vercel.app/',
  },
];

// Lojas virtuais feitas na Nuvemshop (publicadas com autorização das clientes)
const projectStores = [
  {
    key: 'sissi',
    image: imgSissi,
    imageSm: imgSissiSm,
    link: 'https://sissi12.lojavirtualnuvem.com.br/',
  },
];

// Nome e categoria de cada projeto ficam em src/i18n ("portfolio.projects").
// O primeiro item aparece em destaque, ocupando a linha inteira
const projectsData = [
  {
    key: 'dashboard',
    image: imgDashboard,
    imageSm: imgDashboardSm,
    link: 'https://pulse-admin-whrw.vercel.app/',
  },
  {
    key: 'advocacia',
    image: imgAdvocacia,
    imageSm: imgAdvocaciaSm,
    link: 'https://site-advocacia2.vercel.app/',
  },
  {
    key: 'sorriso',
    image: imgDentista,
    imageSm: imgDentistaSm,
    link: 'https://clinica-sorriso-sable.vercel.app/',
  },
  {
    key: 'office',
    image: imgOffice,
    imageSm: imgOfficeSm,
    link: 'https://office-magic.vercel.app/',
  },
  {
    key: 'arco',
    image: imgClinica,
    imageSm: imgClinicaSm,
    link: 'https://arco-odontologia.vercel.app/',
  },
];

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

// Card em formato de janela de navegador mostrando o endereço real do projeto
const ProjectCard = ({ project: p, featured = false }) => {
  const { t } = useI18n();
  const project = { ...p, ...t(`portfolio.projects.${p.key}`) };
  return (
  <a
    className={`project-card ${featured ? 'is-featured' : ''}`}
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={t('portfolio.openAria', { title: project.title, category: project.category })}
  >
    <div className="browser-bar" aria-hidden="true">
      <span className="browser-dots"><i /><i /><i /></span>
      <span className="browser-url">{hostOf(project.link)}</span>
    </div>
    <div className="project-thumb">
      <img
        src={project.image}
        srcSet={`${project.imageSm} 640w, ${project.image} 1280w`}
        sizes={featured ? '(max-width: 760px) 100vw, 1200px' : '(max-width: 760px) 100vw, 600px'}
        alt={t('portfolio.alt', { title: project.title })}
        className="project-image"
        width="1280"
        height="800"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div className="project-info">
      <div>
        <span className="project-category">{project.category}</span>
        <h4 className="project-title">{project.title}</h4>
      </div>
      <span className="project-open" aria-hidden="true">
        {t('portfolio.open')} <ArrowUpRight size={16} />
      </span>
    </div>
  </a>
  );
};

const Portfolio = () => {
  const { t } = useI18n();
  return (
  <section className="portfolio-section" id="portfolio">
    <div className="portfolio-container">
      <header className="section-head">
        <h2>{t('portfolio.title')}</h2>
        <p>{t('portfolio.lead')}</p>
      </header>

      <h3 className="portfolio-group">
        {t('portfolio.landing')} <span className="portfolio-count">{projectLandingPage.length}</span>
      </h3>
      <div className="projects-grid">
        {projectLandingPage.map((project) => (
          <ProjectCard project={project} key={project.link} />
        ))}
      </div>

      <h3 className="portfolio-group">
        {t('portfolio.stores')} <span className="portfolio-count">{projectStores.length}</span>
      </h3>
      <div className="projects-grid">
        {projectStores.map((project) => (
          <ProjectCard project={project} featured key={project.link} />
        ))}
      </div>

      <h3 className="portfolio-group">
        {t('portfolio.sites')} <span className="portfolio-count">{projectsData.length}</span>
      </h3>
      <div className="projects-grid">
        {projectsData.map((project, i) => (
          <ProjectCard project={project} featured={i === 0} key={project.link} />
        ))}
      </div>
    </div>
  </section>
  );
};

export default Portfolio;
