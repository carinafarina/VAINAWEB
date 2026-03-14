import React, { useEffect, useState } from 'react'

const App = () => {

  const [contador, setContador] = useState(0)

  //useEffect(()=>{
  // console.log("useEffect executou!")
  //},[])

  useEffect(()=>{
    console.log(`O contador mudou para: ${contador}`)
  },[contador])

  return (
    <div>
      <p>{contador}</p>
      <button onClick={()=> setContador (contador +1 )}>Incrementar</button>
    </div>
  )
}

export default App;
