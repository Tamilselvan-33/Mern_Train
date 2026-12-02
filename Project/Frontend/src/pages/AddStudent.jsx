import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AddStudentForm from '../components/AddStudentForm'
import { createStudent } from '../services/student_api'

function AddStudent() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAdd = async (formData) => {
    try {
      setLoading(true)
      setError('')
      await createStudent(formData)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-4 text-2xl font-semibold">Add Student</h1>

      {error && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <AddStudentForm onSubmit={handleAdd} loading={loading} />
    </div>
  )
}

export default AddStudent
