import { useState } from 'react'

function EditStudentForm({
  student,
  onUpdate,
  onPatch,
  loading = false,
}) {
  const [name, setName] = useState(student?.name || '')
  const [course, setCourse] = useState(student?.course || '')
  const [year, setYear] = useState(String(student?.year || '1'))
  const [notes, setNotes] = useState(student?.notes?.trim() || '')
  const [profileImage, setProfileImage] = useState(null)
  const [txtFile, setTxtFile] = useState(null)
  const [pptFile, setPptFile] = useState(null)

  const buildFormData = (isPatch) => {
    const formData = new FormData()

    if (isPatch) {
      if (name.trim() !== student.name) formData.append('name', name.trim())
      if (course.trim() !== student.course)
        formData.append('course', course.trim())
      if (Number(year) !== student.year) formData.append('year', year)
      if (notes !== (student.notes?.trim() || ''))
        formData.append('notes', notes)
    } else {
      formData.append('name', name.trim())
      formData.append('course', course.trim())
      formData.append('year', year)
    }

    if (profileImage) formData.append('profileImage', profileImage)
    if (txtFile) formData.append('txtFile', txtFile)
    if (pptFile) formData.append('pptFile', pptFile)

    return formData
  }

  const handleFullUpdate = (e) => {
    e.preventDefault()
    onUpdate(buildFormData(false))
  }

  const handlePartialUpdate = () => {
    onPatch(buildFormData(true))
  }

  return (
    <form
      onSubmit={handleFullUpdate}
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
          Notes (for PATCH)
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          New Profile Image (optional)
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
          New Notes File (.txt, optional)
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
          New Presentation (.ppt/.pptx, optional)
        </label>
        <input
          type="file"
          accept=".ppt,.pptx"
          onChange={(e) => setPptFile(e.target.files[0] || null)}
          className="mt-1 block w-full text-sm text-slate-600"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Update (PUT)'}
        </button>

        <button
          type="button"
          onClick={handlePartialUpdate}
          disabled={loading}
          className="flex-1 rounded-lg bg-amber-600 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Patch (PATCH)'}
        </button>
      </div>
    </form>
  )
}

export default EditStudentForm
