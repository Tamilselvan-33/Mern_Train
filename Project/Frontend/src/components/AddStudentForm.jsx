import { useState } from 'react'

function AddStudentForm({ onSubmit, loading = false }) {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [year, setYear] = useState('1')
  const [profileImage, setProfileImage] = useState(null)
  const [txtFile, setTxtFile] = useState(null)
  const [pptFile, setPptFile] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', name.trim())
    formData.append('course', course.trim())
    formData.append('year', year)
    if (profileImage) formData.append('profileImage', profileImage)
    if (txtFile) formData.append('txtFile', txtFile)
    if (pptFile) formData.append('pptFile', pptFile)

    onSubmit(formData)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter student name"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Course
        </label>
        <input
          type="text"
          required
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="e.g. CSE"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Year</label>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Profile Image (.jpg, .png, .webp)
        </label>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={(e) => setProfileImage(e.target.files[0] || null)}
          className="mt-1 block w-full text-sm text-slate-600"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Notes File (.txt)
        </label>
        <input
          type="file"
          accept=".txt"
          onChange={(e) => setTxtFile(e.target.files[0] || null)}
          className="mt-1 block w-full text-sm text-slate-600"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Presentation (.ppt, .pptx)
        </label>
        <input
          type="file"
          accept=".ppt,.pptx"
          onChange={(e) => setPptFile(e.target.files[0] || null)}
          className="mt-1 block w-full text-sm text-slate-600"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Add Student'}
      </button>
    </form>
  )
}

export default AddStudentForm
