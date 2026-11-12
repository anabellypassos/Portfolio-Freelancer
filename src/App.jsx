import NavBar from './components/nav-bar/nav-bar';
import Hero from './components/hero/hero.jsx';
import TechStack from './components/TechStack/TechStack.jsx';
import Services from './components/services/services';
import Portfolio from './components/portfolio/portfolio';
import WorkProcess from './components/Work/WorkProcess.jsx';
import AboutMe from './components/AboutMe/AboutMe.jsx';
import Reviews from './components/Reviews/Reviews.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import ScrollProgress from './components/ScrollProgress/ScrollProgress.jsx';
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
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
