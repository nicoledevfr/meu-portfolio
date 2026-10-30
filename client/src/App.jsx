import Menu from "./componentes/Menu/Menu";
import Home from "./pages/Inicio/Inicio";
import AboutMe from "./pages/AboutMe/AboutMe";
import Skills from "./pages/Habilidades/Skills";
import Contato  from "./pages/Contato/Contato";
import Projects from "./pages/Projects/Projects";
import Footer from "./componentes/Footer/Footer";

function App() {
  
  return (
    <>
      <Menu />
      <Home />
      <Projects />
      <AboutMe />
      <Skills />
      <Contato />
      <Footer />
    </>
  );
}

export default App;
