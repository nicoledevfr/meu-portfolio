import "./Skills.css";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { TbBrandVite } from "react-icons/tb";
import { SiReactrouter } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { DiPostgresql } from "react-icons/di";
import { TbSql } from "react-icons/tb";
import { FaGear } from "react-icons/fa6";
import tintaimg from "../../assets/tinta.png"

export default function Skills() {
  return (
    <section className="secao_skills" id= "habilidades">
      <div className="container-skills">
        <h1 className="titulo-skills">HABILIDADES</h1>
        <div className="cards_skills">
          <div className="card-esquerda">
            <div className="tinta">
              <img src={tintaimg} alt="imagem tinta" className="img-tinta"/>
            </div>
            <h1 className="titulocard">
              <span className="contraste-titulo-frontend">Fron</span>t-End
            </h1>
            <p className="descricao-card">
              Desenvolvimento de interfaces modernas e responsivas com React,
              JavaScript, HTML e CSS.
            </p>
            <div className="lista-card">
              <ul className="nome-tecnologia">
                <li>
                  HTML & CSS <FaHtml5 /> <FaCss3Alt />
                </li>
                <li>
                  React <FaReact />
                </li>
                <li>
                  Vite <TbBrandVite />
                </li>
                <li>
                  React Router <SiReactrouter />
                </li>
                <li>
                  Fetch API <TbApi />
                </li>
              </ul>
             
            </div>
          </div>

          <div className="card-direita">
           <div className="engrenagem">
                <FaGear />
           </div>
            <h1 className="titulocard">
              Back-End & Dat
              <span className="contraste-titulo-backend">aBa</span>
              se
            </h1>
            <p className="descricao-card">
              Desenvolvimento de APIs REST, lógica de servidor e gerenciamento
              de bancos de dados relacionais.
            </p>
            <div className="lista-card">
              <ul className="nome-tecnologia">
                <li>
                  Node.js <FaNodeJs />
                </li>
                <li>
                  Express.js <SiExpress />
                </li>
                <li>
                  PostgreSQL <DiPostgresql />
                 
                </li>
                <li>
                  SQL <TbSql />
                </li>
                <li>
                  Rest API <TbApi />
                </li>
              </ul>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
