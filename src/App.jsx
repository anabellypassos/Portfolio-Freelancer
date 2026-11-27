import NavBar from './components/nav-bar/nav-bar';
import Hero from './components/hero/hero.jsx';
import TechStack from './components/TechStack/TechStack.jsx';
import Services from './components/services/services';
import Portfolio from './components/portfolio/portfolio';
import WorkProcess from './components/Work/WorkProcess.jsx';
import AboutMe from './components/AboutMe/AboutMe.jsx';
import Globe from './components/Globe/Globe.jsx';
import Reviews from './components/Reviews/Reviews.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import ScrollProgress from './components/ScrollProgress/ScrollProgress.jsx';
import WhatsAppFloat from './components/WhatsAppFloat/WhatsAppFloat.jsx';
import './App.css';

function App() {
  return (
    <>
      <ScrollProgress />
      <NavBar />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <Portfolio />
        <WorkProcess />
        <AboutMe />
        <Globe />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
