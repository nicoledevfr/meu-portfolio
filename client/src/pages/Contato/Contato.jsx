import "./Contato.css";
import { IoIosLink } from "react-icons/io";

export default function Contato() {
  return (
    <div id="contato" className="secao-contato">
      <div className="container-contato">
        <div className="container-texto-contato">
          <h2 className="titulo-contato">CONTATO</h2>
          <p className="texto-contato">
            Vamos criar algo incrível juntos. Entre em contato por uma das
            plataformas ou envie-me uma mensagem...
          </p>
          <div className="links-contato">
            <a href="https://github.com/nicoledevfr">https://github.com/nicoledevfr <IoIosLink /></a>
          <a
            href="https://www.linkedin.com/in/nicole-cassiano-dev/">
            www.linkedin.com/in/nicole-cassiano-dev <IoIosLink />
          </a>
          <a href="#">nicolecassdevf@gmail.com <IoIosLink /> </a>
          </div>
          
        </div>
        <div className="container-formulario">
          <form>
            <div className="card-formulario">
              <div className="column-formulario">
                <label htmlFor="">NOME</label>
                <input type="text" placeholder="Seu nome" required />

                <label htmlFor="">EMAIL</label>
                <input type="email" placeholder="Seuemail@gmail.com" required />

                <label htmlFor="">ASSUNTO</label>
                <input type="text" placeholder="Assunto" required />

                <label htmlFor="">MENSAGEM</label>
                <textarea
                  name=""
                  id=""
                  placeholder="Mensagem"
                  required
                ></textarea>
              </div>

              <button type="submit" className="botao-enviar">
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
