import React from 'react'
import { Link } from 'react-router-dom'

function Entete() {
  return (
    <nav className='flex justify-between items-center py-4 text-2xl'>
        <Link to={'/'}>DEMANDES</Link>
        <ul className='flex gap-4'>
            <li>
                <Link className='text-blue-900' to={'/requests'}>Afficher</Link>
            </li>
             <li>
                <Link className='text-blue-900' to={'/requests/new'}>Creer</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Entete