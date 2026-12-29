import "./Projects.css";
import { GoChevronLeft } from "react-icons/go";
import { GoChevronRight } from "react-icons/go";
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import { FaGithub } from "react-icons/fa";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Projects() {
  const [projetos, setProjetos] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const [index, setIndex] = useState(0); // <- novo
  const [fimDaLista, setFimDaLista] = useState(false);

  useEffect(() => {
    async function listarProjetos() {
      try {
        const response = await axios.get("https://meu-portfolio-0ug7.onrender.com/api/projetos");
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

  // reseta pro primeiro quando troca filtro
  useEffect(() => {
    setIndex(0);
    setFimDaLista(false);
  }, [categoriaSelecionada]);

  const navegar = (direcao) => {
    if (projetosFiltrados.length === 0) return;

    if (projetosFiltrados.length === 1) {
      setFimDaLista((atual) => !atual);
      return;
    }

    if (fimDaLista) {
      setFimDaLista(false);
      setIndex(direcao > 0 ? 0 : projetosFiltrados.length - 1);
      return;
    }

    setFimDaLista(false);
    setIndex((i) => (i + direcao + projetosFiltrados.length) % projetosFiltrados.length);
  };

  const next = () => navegar(1);

  const prev = () => {
    navegar(-1);
  };

  const projetoAtual = projetosFiltrados[index];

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

      {/* GALERIA */}
      <div className="galeria-projetos">
        <div className="navegacao-galeria">
          <button
            onClick={prev}
            className="botao-filtro seta-galeria seta-anterior"
            aria-label="Projeto anterior"
          >
            <GoChevronLeft />
          </button>

          {!projetoAtual || fimDaLista ? (
            <div className="projeto-card" id="projeto-card-indisponivel">
              {!projetoAtual
                ? "Projetos dessa Stack estarão disponíveis em breve!"
                : "Não há mais projetos para essa stack, em breve adicionarei mais.."}
            </div>
          ) : (
            <div className="projeto-card" key={projetoAtual.id}>
              <img
                src={projetoAtual.imagem}
                alt={`Imagem do projeto ${projetoAtual.nome}`}
                className="projeto-imagem"
              />
              <h2> {projetoAtual.nome} </h2>
              <p> {projetoAtual.descricao} </p>
              <div className="tecnologias-projeto">
                <p>{projetoAtual.tecnologias}</p>
              </div>
              <div className="acoes-projeto">
                <a
                  className="botao-github"
                  href={projetoAtual.url_do_projeto}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver no GitHub <FaGithub />
                </a>
                {(projetoAtual.categoria === "Frontend" ||
                  projetoAtual.categoria === "FullStack") &&
                  projetoAtual.url_do_site && (
                    <a
                      className="botao-site"
                      href={projetoAtual.url_do_site}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver site <LiaExternalLinkAltSolid />
                    </a>
                  )}
              </div>
            </div>
          )}

          <button
            onClick={next}
            className="botao-filtro seta-galeria seta-proxima"
            aria-label="Proximo projeto"
          >
            <GoChevronRight />
          </button>
        </div>

        {projetosFiltrados.length > 0 && (
          <div className="indicadores-projetos">
            {projetosFiltrados.length === 1 ? (
              <>
                <button
                  onClick={() => setFimDaLista(false)}
                  className={`botao-filtro${!fimDaLista ? " selecionado" : ""}`}
                  aria-label="Ir para o projeto"
                />
                <button
                  onClick={() => setFimDaLista(true)}
                  className={`botao-filtro${fimDaLista ? " selecionado" : ""}`}
                  aria-label="Ir para o aviso de fim da categoria"
                />
              </>
            ) : (
              projetosFiltrados.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setFimDaLista(false);
                    setIndex(i);
                  }}
                  className={`botao-filtro${i === index && !fimDaLista ? " selecionado" : ""}`}
                  aria-label={`Ir para o projeto ${i + 1}`}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
