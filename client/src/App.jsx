import Menu from "./componentes/Menu/Menu";
import Home from "./pages/Home/Home";
import AboutMe from "./pages/AboutMe/AboutMe";
import Skils from "./pages/Skills/Skills";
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
      <Skils />
      <Contato />
      <Footer />
    </>
  );
}

export default App;
