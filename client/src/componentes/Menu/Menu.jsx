import "./Menu.css";

export default function Menu() {
    return (
      <header className="header_menu">
      <div className="container-menu">
        <div className="titulo-meu-nome">
          <a href="#home">Nicole Cassiano</a>
        </div>
        <div className="container-links">
          <nav>
            <a href="#projetos">Meus projetos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </div>
    </header>
    )
 
}