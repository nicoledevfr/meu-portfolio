export function projetoCreateValidate(request, response, next) {
  const { nome, descricao, tecnologias, categoria, url_do_projeto } =
    request.body ?? {};
  const categoriasPermitidas = ["Front-end", "Back-end", "Full-stack"];

  if (
    typeof nome !== "string" ||
    nome.trim().length === 0 ||
    nome.trim().length > 100
  ) {
    return response
      .status(400)
      .json({ error: "O nome deve ser uma string entre 1 e 100 caracteres" });
  }

  if (typeof descricao !== "string" || descricao.trim().length === 0) {
    return response
      .status(400)
      .json({ error: "A descrição é obrigatória e deve ser uma string" });
  }

  if (
    typeof categoria !== "string" ||
    !categoriasPermitidas.includes(categoria.trim())
  ) {
    return response
      .status(400)
      .json({
        error: "A categoria deve ser Front-end, Back-end ou Full-stack",
      });
  }

  if (
    typeof tecnologias !== "string" ||
    tecnologias.trim().length === 0 ||
    tecnologias.trim().length > 200
  ) {
    return response
      .status(400)
      .json({ error: "As tecnologias devem ter entre 1 e 200 caracteres" });
  }

  if (
    typeof url_do_projeto !== "string" ||
    url_do_projeto.trim().length === 0 ||
    url_do_projeto.trim().length > 200
  ) {
    return response
      .status(400)
      .json({ error: "A URL do projeto deve ter entre 1 e 200 caracteres" });
  }

  try {
    const url = new URL(url_do_projeto.trim());

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Protocolo inválido");
    }
  } catch {
    return response
      .status(400)
      .json({
        error: "A URL do projeto deve ser uma URL HTTP ou HTTPS válida",
      });
  }

  request.body.nome = nome.trim();
  request.body.descricao = descricao.trim();
  request.body.tecnologias = tecnologias.trim();
  request.body.categoria = categoria.trim();
  request.body.url_do_projeto = url_do_projeto.trim();

  next();
}
