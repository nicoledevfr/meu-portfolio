import "sweetalert2/dist/sweetalert2.min.css";
import "./Contato.css";
import { IoIosLink } from "react-icons/io";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import Swal from "sweetalert2";

const sweetAlertClasses = {
  popup: "swal-popup",
  title: "swal-title",
  htmlContainer: "swal-text",
  confirmButton: "swal-confirm-button",
};

export default function Contato() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [subject, setSubject] = useState("");
const [message, setMessage] = useState("");

  function pegarEmail(e) {
    e.preventDefault();
   

    const templateParams = {
      name: name,
      from_name: name,
      subject: subject,
      message: message,
      email: email,
    }
    emailjs.send("service_3i1dr64", "template_x895dp9", templateParams, "5XAAjWkNbEbFTGpVV").then((response) => {
      console.log("Email enviado com sucesso!", response.status, response.text);
    setName("");
    setEmail("");
    setSubject("");
    setMessage(""); 

    }, (error) => {
      console.log("Erro ao enviar o email:", error);
    });
  
    return;
  }
  
  function sucessoEnviarEmail() {
    if (name && email && subject && message) {
      Swal.fire({
        icon: "success",
        title: "Email enviado com sucesso!",
        customClass: {
          ...sweetAlertClasses,
          icon: "swal-icon-success",
        },
      });
    } else {
      Swal.fire({
        icon: "error",
        text: "Por favor, preencha todos os campos antes de enviar.",
        customClass: {
          ...sweetAlertClasses,
          icon: "swal-icon-error",
        },
      });

    }
  }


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
          <form onSubmit={pegarEmail}>
            <div className="card-formulario">
              <div className="column-formulario">
                <label htmlFor="">NOME</label>
                <input type="text" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} required />

                <label htmlFor="">EMAIL</label>
                <input type="email" placeholder="Seuemail@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

                <label htmlFor="">ASSUNTO</label>
                <input type="text" placeholder="Assunto" value={subject} onChange={(e) => setSubject(e.target.value)} required />

                <label htmlFor="">MENSAGEM</label>
                <textarea
                  name=""
                  id=""
                  placeholder="Mensagem"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="botao-enviar" onClick={sucessoEnviarEmail}>
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
