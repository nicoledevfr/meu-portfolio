import "./Projects.css";

import { LiaExternalLinkAltSolid } from "react-icons/lia";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Projects() {
  const [projetos, setProjetos] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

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

  const projetosFiltrados =
    categoriaSelecionada === null
      ? projetos
      : projetos.filter(
          (projeto) => projeto.categoria === categoriaSelecionada,
        );

  return (
    <section className="projetos-secao" id="projetos">
      <div className="titulo-projetos">
        <h1>PROJETOS</h1>
      </div>

      <div className="filtros-projetos">
        <button
          className={`botao-filtro${categoriaSelecionada === null ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === null}
          onClick={() => setCategoriaSelecionada(null)}
        >
          Todos
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "Frontend" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "Frontend"}
          onClick={() => setCategoriaSelecionada("Frontend")}
        >
          Frontend
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "Back-end" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "Back-end"}
          onClick={() => setCategoriaSelecionada("Back-end")}
        >
          Backend
        </button>
        <button
          className={`botao-filtro${categoriaSelecionada === "FullStack" ? " selecionado" : ""}`}
          aria-pressed={categoriaSelecionada === "FullStack"}
          onClick={() => setCategoriaSelecionada("FullStack")}
        >
          FullStack
        </button>
      </div>

      <div className="projetos-lista">
        {projetosFiltrados.map((projeto) => (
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
