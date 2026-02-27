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
               <li className='mx-2'><Link href={'/hooks/useEffect/sample01'}>Fetch App</Link></li>
               <li className='mx-2'><Link href={`/hooks/useState/todoapp1`}>Use State</Link></li>
               <li className='mx-2'><Link href={`/hooks/useContext/sample01`}>UseContext</Link></li>
               <li className='mx-2'><Link href={`/hooks/useContext/sample02`}>UseContext 2</Link></li>
            </ul>
         </nav>
      </header>
   )
}
