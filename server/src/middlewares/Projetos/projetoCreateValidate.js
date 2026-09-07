export function projetoCreateValidate(request, response, next) {
const { nome, descricao, tecnologias, categoria, url_do_projeto } = request.body;

  if (typeof nome !== "string") {
    return response.status(400).json({ error: "O nome do projeto é obrigatório e deve ser uma string" });
  } 
  
  if (typeof descricao !== "string") {
    return response.status(400).json({ error: "A descrição é obrigatória e deve ser uma string" });
  } 
  
  if (typeof categoria !== "string") {
    return response.status(400).json({ error: "A categoria é obrigatória e deve ser uma string" });
  } 
  
  if (typeof tecnologias !== "string") {
    return response.status(400).json({ error: "As tecnologias devem ser uma string" });
  } 
  
  if (typeof url_do_projeto !== "string") {
    return response.status(400).json({ error: "A URL do projeto é obrigatória e deve ser uma string" });
    
  }
  next();
}