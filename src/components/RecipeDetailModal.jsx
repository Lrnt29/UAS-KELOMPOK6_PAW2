import { Clock, Users } from 'lucide-react'
import { useEffect, useRef } from 'react'

/** Pop-up detail resep: bahan-bahan dan langkah memasak. */
const RecipeDetailModal = ({ recipe, onClose, onEdit }) => {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-detail-title"
    >
      <div className="modal-box max-w-2xl">
        <span className="badge badge-soft badge-primary">
          {recipe.category}
        </span>
        <h3
          id="recipe-detail-title"
          className="mt-2 text-xl font-bold break-words"
        >
          {recipe.title}
        </h3>

        <div className="text-base-content/70 mt-1 flex gap-4 text-sm">
          <span className="inline-flex items-center gap-1">
            <Clock size={14} />
            {recipe.cookTime} menit
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={14} />
            {recipe.servings} porsi
          </span>
        </div>

        {recipe.description && (
          <p className="mt-3 break-words whitespace-pre-line">
            {recipe.description}
          </p>
        )}

        <h4 className="mt-5 font-semibold">Bahan-bahan</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {recipe.ingredients.map((item, index) => (
            <li key={`${index}-${item}`} className="break-words">
              {item}
            </li>
          ))}
        </ul>

        <h4 className="mt-5 font-semibold">Langkah memasak</h4>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          {recipe.steps.map((item, index) => (
            <li key={`${index}-${item}`} className="break-words">
              {item}
            </li>
          ))}
        </ol>

        <div className="modal-action">
          <button
            ref={closeRef}
            type="button"
            className="btn btn-ghost"
            onClick={onClose}
          >
            Tutup
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onEdit(recipe)}
          >
            Edit resep
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  )
}

export default RecipeDetailModal
