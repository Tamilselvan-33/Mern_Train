import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <>
      <nav className="bg-slate-800 text-white px-6 py-4 shadow-md mb-6">
        <ul className="flex items-center justify-center gap-8 list-none m-0 p-0">
          <li>
            <Link to="/home" className="hover:text-blue-400 font-medium transition">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-400 font-medium transition">About</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-400 font-medium transition">Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar