import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EditStudentForm from '../components/EditStudentForm'
import {
  getAllStudents,
  getStudentById,
  patchStudent,
  updateStudent,
} from '../services/student_api'

function EditStudentBody({ studentId }) {
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    getStudentById(studentId)
      .then((res) => {
        if (!cancelled) {
          setStudent(res?.data || null)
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
  }, [studentId])

  const handleUpdate = async (formData) => {
    try {
      setSaving(true)
      setError('')
      await updateStudent(studentId, formData)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || err.message)
    } finally {
      setSaving(false)
    }
  }

  const handlePatch = async (formData) => {
    try {
      setSaving(true)
      setError('')
      await patchStudent(studentId, formData)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Loading student...</p>
  }

  return (
    <div>
      {error && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {student && (
        <EditStudentForm
          key={student._id}
          student={student}
          onUpdate={handleUpdate}
          onPatch={handlePatch}
          loading={saving}
        />
      )}
    </div>
  )
}

function EditStudent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [students, setStudents] = useState([])

  useEffect(() => {
    let cancelled = false

    getAllStudents()
      .then((res) => {
        if (!cancelled) setStudents(res?.data || [])
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-4 text-2xl font-semibold">Edit Student</h1>

      <select
        value={id || ''}
        onChange={(e) => {
          if (e.target.value) navigate(`/edit/${e.target.value}`)
          else navigate('/edit')
        }}
        className="mb-6 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
      >
        <option value="">-- Select a student --</option>
        {students.map((item) => (
          <option key={item._id} value={item._id}>
            {item.name} ({item.course})
          </option>
        ))}
      </select>

      {id ? (
        <EditStudentBody key={id} studentId={id} />
      ) : (
        <p className="text-sm text-slate-600">
          Pick a student above to edit or patch.
        </p>
      )}
    </div>
  )
}

export default EditStudent
