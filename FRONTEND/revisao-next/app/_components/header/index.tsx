import Link from 'next/link'
import React from 'react'

export default function Header() {
  return (
   
      <header className='flex h-20 justify-between pl-10 px-10 items-center'>
        <h1 className='text-3xl font-bold'>header</h1>
        <nav>
          <Link href="/contato">Contato</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
      </header>
    
  )
}
