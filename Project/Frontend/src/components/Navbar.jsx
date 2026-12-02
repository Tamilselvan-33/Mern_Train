import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-bold">
          Student Manager
        </Link>

        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-400">
            View Student
          </Link>
          <Link to="/add" className="hover:text-indigo-400">
            Add Student
          </Link>
          <Link to="/edit" className="hover:text-indigo-400">
            Edit Student
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
