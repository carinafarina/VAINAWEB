import axios from 'axios';
import React from 'react'
import { useEffect, useState } from 'react'
import "./App.scss"


const App = () => {

  const[filmes, setFilmes] = useState([]);
  const[categoria, setCategporia] = useState(`animation`)

  useEffect(()=>{
    const pegarDados = async () =>{
      const dados = await axios.get(`https://api.sampleapis.com/movies/${categoria}`)//interpolação
      setFilmes(dados.data)
      console.log(dados.data);
    }
    pegarDados()
  },[categoria])//arry de dependencia
  return (
    <>
    <div>
      <button onClick={()=> setCategporia("animation")}>Animação</button>
      <button onClick={()=> setCategporia("comedy")}>Comédia</button>
      <button onClick={()=> setCategporia("family")}>Fámilia</button>
    </div>
      <section>
        {
          filmes.map((item)=>(
            <article key={item.id}>
              <img src={item.posterURL} alt={`Imagem de capa do filme${item.title}`}/>
              <h2>{item.title}</h2>
            </article>
          ))          
        }
      </section>
    </>
  )
}

export default App
