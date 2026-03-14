import React, { useState } from 'react'

export default function Contador() {

    const [Contador, setContador] = useState (0)
  return (
    <div>
      <p>Contador: {Contador}</p>
      <button onClick={() => setContador(Contador +1)}>Incrementar</button>
    </div>
  )
}
