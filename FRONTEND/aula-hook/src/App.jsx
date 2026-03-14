import React, { useEffect, useState } from 'react'


export default function App (){

  /*const [contador, setContador] = useState (0);
  const[menos, setMenos] = useState (10);


  useEffect(()=>{
    console.log("Contador mudou para:", contador, menos)
  },[contador, menos])
  
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(()=>{
    if(nome.trim !== ""){
      setMensagem(`Olá, ${nome}! Seja bem-vindo(a)!`)

    }else{
      setMensagem()
    }
  },[nome])*/
  const [hora, setHora] = useState (new Date());

  useEffect(()=>{
    const intervalo = setInterval(()=>{
      setHora(new Date());
    },1000)

    return()=>clearInterval(intervalo);
  },[]);
  return (
    <>
      <h1>Boa noite! </h1>  

      <div style={{textAlign: "center", fontFamily: "Arial"}}>
        <h2>Relogio em tempo real</h2>
        <p>{hora.toLocaleTimeString("pt-BR")}</p>
      </div>      


      </>
      
  )
}


// ciclo de vida, set interval, set timout

/* <h2>{contador}</h2> 
      <h2>{menos}</h2>
      <button onClick={()=>setContador(contador + 1)}>Incrementar</button>
      <button onClick={()=>setMenos(menos - 1)}>Decremento</button>
      <br />
      <h1>Exemplo 2</h1>
      <input type='text' 
      value={nome} placeholder='Digite seu Nome' onChange={(e)=>setNome(e.target.value)} />  
      <p>{mensagem}</p> */