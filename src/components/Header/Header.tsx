import Link from 'next/link'
import React from 'react'

export default function Header() {
   return (
      <header className='flex px-2 py-4 bg-blue-900 justify-between items-center'>
         <h1>
            <Link href={'/'}>Homepage</Link>
         </h1>
         <nav>
            <ul className='flex'>
               <li className='mx-1'><Link href={'/users'}>Fetch App</Link></li>
               <li className='mx-1'><Link href={'/todoapp'}>Todo App</Link></li>
            </ul>
         </nav>
      </header>
   )
}
