import axios from "axios"
import { useEffect, useState } from "react"
import  "./style.scss"

function App() {
  
  const [info, setInfo] = useState([])
  const pegarDados = async() =>{  //Função assincrona= espera a resposta
    const dados = await axios.get("https://fakestoreapi.com/products") // eespera pedido ficr pronto //  pega  a resposta
    setInfo(dados.data)
    console.log(dados);
  }
  useEffect(()=>{
    pegarDados()
  },[]) // quando usar useEfeect colocar (, e conchete  - ememplo },[]))

  return (
    <> 
    <div>
      {info.map((item, indice)=> (
        <article key={indice}>
          <img src={item.image} alt={`imagem do produto: ${item.title}`}/> 
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <button>Comprar agora</button>
        </article>        
       ))}

    </div>    
    </>
  )
}

export default App
