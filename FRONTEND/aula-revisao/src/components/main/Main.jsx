import React, { useState } from 'react'

const Main = () => {

    const [titulo, setTitulo] = useState("Primeira aula do ano.")
    const [like, setLike] = useState(0)
    function alteraTitulo(){
        setTitulo('Sejam todos bem vindos!')
    }
    function darLike(){
        setLike(like + 1)
    }
    return (
    <main>
        <h1>{titulo}</h1>
        <button onClick={alteraTitulo}>Mudar</button>
        <h1>{like}</h1>
        <button onClick={darLike}>Curtir</button>
    </main>
  )
}

export default Main
