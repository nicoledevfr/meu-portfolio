import "./Projects.css";

import { LiaExternalLinkAltSolid } from "react-icons/lia";
import axios from "axios";
import { useEffect, useState } from "react";



export default function Projects() {
  const [projetos, setProjetos] = useState([]);

  useEffect(() => {
    async function listarProjetos() {
      try {
        const response = await axios.get("http://localhost:8888/api/projetos");
        setProjetos(response.data.projetos);
      } catch (error) {
        console.error("Erro ao obter projetos:", error);
      }
    }

    listarProjetos();
  }, []);

  return (
    <section className="projetos-secao" id="projetos">
      <div className="titulo-projetos">
        <h1>PROJETOS</h1>
      </div>

      <div className="filtros-projetos">
        <button>Todos</button>
        <button>Frontend</button>
        <button>Back-end</button>
        <button>FullStack</button>
      </div>

      <div className="projetos-lista">
       
          {projetos.map((projeto) => (
            <div className="projeto-card" key={projeto.id}>
              <img
                src={projeto.imagem}
                alt={`Imagem do projeto ${projeto.nome}`}
                className="projeto-imagem"
              />
              <h2> {projeto.nome} </h2>
              <p> {projeto.descricao} </p>
              <div className="tecnologias-projeto">
                <p>{projeto.tecnologias}</p>
              </div>
              <a href={projeto.url_do_projeto} target="_blank" rel="noreferrer">
                Ver Projeto <LiaExternalLinkAltSolid />
              </a>
            </div>
          ))}
       
      </div>
    </section>
  );
}
