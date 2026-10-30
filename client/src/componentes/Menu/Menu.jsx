import "./Menu.css";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Menu() {
  const [menuAberto, setMenuAberto] = useState(false);

    return (
      <header className="header_menu">
      <div className="container-menu">
        <div className="titulo-meu-nome">
          <a href="#home">NICOLE </a>
        </div>
        <button
          className="botao-menu-mobile"
          type="button"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="links-principais"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <div className={`container-links${menuAberto ? " menu-aberto" : ""}`}>
          <nav id="links-principais" aria-label="Navegação principal">
            <a href="#projetos" onClick={() => setMenuAberto(false)}>Meus projetos</a>
             <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre mim</a>
            <a href="#habilidades" onClick={() => setMenuAberto(false)}>Habilidades</a>
            <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
            
          </nav>
        </div>
      </div>
    </header>
    )
 
}