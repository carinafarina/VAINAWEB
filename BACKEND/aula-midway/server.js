 const express = require("express");
 const app = express();
 const PORT = 3000;

 //Middleware simples

 //function meuLogger(req, res, next){
   // console.log("Uma requisição foi foi feita!")
   // next();
 //}
 //app.use(meuLogger);
//-------------------------------------------
 // Segundo exemplo

 //   function verificarAcesso (req, res, next){
  //       const autorizado = false;
  //       if (!autorizado){
  //           return res.send("Acesso Negado!")
   //      } 
   //      next();
   //  }
   //app.get("/area-restrita", verificarAcesso, (req, res)=>{
    // res.send("Bem Vindo à área restrita!")
  //});

  //-------------------------------------------
 // Terceiro exemplo

 //function logger (req, res, next){
    //console.log(`${req.method} - ${req.url}`);
   // next();
// }
//app.use(logger);
// roda dinamica quandon tem o /:
 app.get("/produto/:nome", (req, res) => {
    const nome = req.params.nome;
    res.send(`Produto Selecionado: ${nome}`)
 });

 app.get("/usuario/:id", (req, res) => {
    const id = req.params.id;
    res.send(`VoCê pediu o usuário: ${id}`)
 });

  app.get("/", (req, res) => {
    res.send("Dia chuvoso!")
 });

 app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
 });