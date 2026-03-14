// function nome(){
//     console.log("Vini");
//     onsole.log("25");
//     onsole.log("Slavador");
// }
// nome();



// function info(nome, idade, cidade){
//     console.log(nome)
//     console.log(idade)
//     console.log(cidade)
// };
// info("Vini", "25", "Salvador")



// let meuNome = "Paulo";

// function mostrarNome(nome){
//     console.log(`Ola ${nome}`)

// };
// mostrarNome("Paulo")



// function soma (n1, n2){
//     return n1 + n2
// }
// console.log(soma(20 + 5));

// aero funcion mais utilizada com metodos
// const dia = () =>  {    
//      console.log("Vini")
// }
// console.log(dia());
// dia();



// Eventos  - onclick = ve o click do mouse

// dessa forma 
// function mudarTexto(){
//     const titulo = document.getElementById("titulo")
//     titulo.textContent = "O texto mudou"

//     if(titulo.textContent === "O texto mudou!"){
//         titulo.textContent = "Boa noite"
//     }else{
//         titulo.textContent = "O texto mudou denovo"
//     }
// }
// // ou dessa forma
// function mudarTexto(){
//     const titulo = document.getElementById("titulo")
//         if(titulo.textContent === "O texto mudou!"){
//         titulo.textContent = "Boa noite"
//     }else{
//         titulo.textContent = "O texto mudou denovo"
//     }
// } 
// ou dessa outra forma

// function mudarTexto(){
//      const titulo = document.getElementById("titulo");
//     titulo.textContent=
//     titulo.textContent=== "O texto mudou" ? "Boa noite ": "O texto mudou";

// }

// evento - onchang - ve o que esta sendo digitado

function mostrarNome(){
    const valor = document.getElementById("nome").value
    document.getElementById("resultado").textContent = "Olá " + valor
};
document.getElementById("nome").addEventListener()    // serve para passar evento .addEventListener() 