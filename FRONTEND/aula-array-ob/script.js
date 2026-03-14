let nomes = ["Vini", "Gabriela", "Karina", "Niedja", "Rafael", "Arthur"];

console.log(nomes);


// Metodo para colocar um novo nome no final do array

nomes.push("Thiago")

// Metodo para colocar um novo nome no inicio do array

nomes.unshift("José")

// Metodo para remover o ultimo nome da lista do array

nomes.pop()

// Metodo para remover o primeiro nome da lista do array

nomes.shift()

// Metodo Splaice primeiro numero define as casas do array e segundo define o que vai exclui (1,1) - para remover e adicionar (1,1 "Igor")

nomes.splice(1,1)


/////////////////////////////////////////////////////////////////////////////////////////////


// Metodo sort é para ordenar os numeros
let numeros = [9,7,1,6,10,8];

numeros.sort(function(a, b) {
    return a - b;
});
console.log(numeros);

//////////////////////////////////////////////////////////////////////////////////////////////////
   ///   Obrientada objeto  \\\

// let pessoas =[{
//     nome:"Rafael",
//     idade: "26",
//     profissao: "Dev",
//     endereco: {
//         rua: "Av.Brasil",
//         num: 94
//     }
// },
// {
//     nome:"Thiago",
//     idade: "25",
//     profissao: "Dev",
// }];

// console.log(pessoas);

// let alunos = {
//     nome: "Pedro",
//     idade: "28",
//     nota: [8.5,9.0, 5.5]
    
// }
// console.log(alunos.nota[0]);

const produtos = [
    {nome: "Notebook",
    preco: 4500,        
    },
    {nome: "Mouse",
    preco: 80,        
    },
    {nome: "Teclado",
    preco: 120,        
    },
    {nome: "Monitor",
    preco: 900,        
    },
]

const container = document.querySelector("#produtos")
for (let i = 0 ; i < produtos.length ; i++ ){
    const item = produtos[i];

    const card = document.createElement("div")
    card.classList.add("card")

    card.innerHTML = `
        <h3>${item.nome}</h3>
        <p>${item.preco}</p>`;

    container.appendChild(card)    
};
