import "./Home.css";
import minhafoto from "../../assets/minha_foto_nicole.png";

export default function Home() {
  return (
    <section className="container_home" id="home">
      <div className="container-esquerda-home">
        <h1 className="titulo-nome-home">Nicole</h1>
        <h2 className="titulo-sobrenome-home">Cassiano</h2>
        
        <div className="frase-e-botao-home">
          <p className="frase-home">Dev Full Stack em formação</p>
          <a href="#projetos" className="link-botao-projetos">
            <button className="botao-projetos">Ver meus projetos</button>
          </a>
        </div>
      </div>

      <div className="container-direita-home">
        <div className="container-foto">
          <img src={minhafoto} alt="Foto de Nicole Cassiano" className="minha-foto" />
        </div>
      </div>
    </section>
  );
}
