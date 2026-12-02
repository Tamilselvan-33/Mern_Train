import { Link } from 'react-router-dom'

function StudentCard({ student, onDelete }) {
  const hasImage = student.profile_image?.trim()
  const hasNotes = student.notes?.trim()
  const hasPpt = student.ppt_file?.trim()

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        {hasImage ? (
          <img
            src={student.profile_image}
            alt={student.name}
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
            {student.name?.[0]?.toUpperCase() || 'S'}
          </div>
        )}

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {student.name}
          </h2>
          <p className="text-sm text-slate-600">
            {student.course} • Year {student.year}
          </p>
        </div>
      </div>

      {hasNotes && (
        <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          {student.notes}
        </p>
      )}

      {hasPpt && (
        <a
          href={student.ppt_file}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-sm font-medium text-indigo-600 underline"
        >
          View Presentation
        </a>
      )}

      <div className="mt-4 flex gap-3 border-t border-slate-100 pt-3">
        <Link
          to={`/edit/${student._id}`}
          className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100"
        >
          Edit
        </Link>

        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(student._id)}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}

export default StudentCard
