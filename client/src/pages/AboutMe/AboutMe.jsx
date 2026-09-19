import "./AboutMe.css";
import pc from "../../assets/computador.png";

export default function AboutMe() {
  return (
    <section className="secao-sobre-mim" id="sobre">
      <div className="container-sobre-mim">
        <div className="container-texto-sobre">
          <p className="texto-quem">QUEM</p>
          <p className="texto-sou">SOU</p>
          <p className="texto-eu">EU?</p>
        </div>

        <div className="container-card-pc">
          <img src={pc} alt="desenho de um computador" className="pc-desenho" />

          <div className="conteudo-tela-pc">
            <p className="nome-destaque-pc">&gt; NICOLE CASSIANO</p>
            <p>
              &gt; SE TEM ALGO QUE ME DEFINE É A CURIOSIDADE E O GOSTO PELAS
              COISAS BEM FEITAS.
            </p>
            <p>
              &gt; ESTOU NO ÚLTIMO ANO DO ENSINO MÉDIO, DIVIDINDO A ROTINA ENTRE
              OS ESTUDOS E A PAIXÃO POR PROGRAMAÇÃO.
            </p>
            <p>
              &gt; SOU ALGUÉM QUE REPARA MUITO NOS PEQUENOS DETALHES, NÃO
              SOSSEGO ATÉ ACERTAR O DESIGN DE UMA INTERFACE EM REACT E ADORO VER
              UMA IDEIA VIRANDO UM PROJETO REAL NO GITHUB.
            </p>
            <p>
              &gt; FORA DO VS CODE, MEU MUNDO ENVOLVE O TEMPO COM A FAMÍLIA E
              AMIGOS.
            </p>
            <p>
              &gt; NO FIM DAS CONTAS, PROGRAMAR É A FORMA QUE ENCONTREI DE
              MISTURAR MINHA LÓGICA COM TODA CRIATIVIDADE DEIXADA PELA MINHA
              CRIANÇA INTERIOR.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
