import { useEffect, useState } from 'react'
import StudentCard from '../components/StudentCard'
import { deleteStudent, getAllStudents } from '../services/student_api'

function ViewStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    getAllStudents()
      .then((res) => {
        if (!cancelled) {
          setStudents(res?.data || [])
          setError('')
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.response?.data?.message || err.message)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleDelete = async (id) => {
    try {
      setError('')
      await deleteStudent(id)
      setStudents((prev) => prev.filter((student) => student._id !== id))
    } catch (err) {
      setError(err?.response?.data?.message || err.message)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">View Students</h1>

      {loading && <p className="mt-4 text-sm text-slate-500">Loading...</p>}

      {error && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && students.length === 0 && (
        <p className="mt-4 text-sm text-slate-600">No students found.</p>
      )}

      {!loading && students.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <StudentCard
              key={student._id}
              student={student}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ViewStudents
