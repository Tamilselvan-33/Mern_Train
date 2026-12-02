import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import AddStudent from './pages/AddStudent'
import EditStudent from './pages/EditStudent'
import ViewStudents from './pages/ViewStudents'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl p-8">
        <Routes>
          <Route path="/" element={<ViewStudents />} />
          <Route path="/add" element={<AddStudent />} />
          <Route path="/edit" element={<EditStudent />} />
          <Route path="/edit/:id" element={<EditStudent />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
