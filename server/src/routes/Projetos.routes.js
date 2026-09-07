import express from "express";
import {projetoCreateValidate } from "../middlewares/Projetos/projetoCreateValidate.js";
import { ProjetoEntity } from "../entidades/ProjetoEntity.js";
import { CREATED_STATUS } from "../constants/server.js";
import { AppDataSource } from "../config/database.js"

const routesProjetos = express.Router();


routesProjetos.post("/api/projetos", projetoCreateValidate, async (request, response) => {
  const { nome, descricao, tecnologias, categoria, url_do_projeto } = request.body;

  const projetoRepository = AppDataSource.getRepository(ProjetoEntity)
  const novoProjeto = projetoRepository.create({
   nome,
   descricao,
   categoria,
   tecnologias,
   url_do_projeto,
  }); 
  await projetoRepository.save(novoProjeto)

  return response.status(CREATED_STATUS).json({ message: "Projeto validado com sucesso!", novoProjeto });
});


export default routesProjetos;
