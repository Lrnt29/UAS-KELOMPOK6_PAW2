import { Clock, Heart, Pencil, Trash2, Users } from 'lucide-react'

const RecipeCard = ({
  recipe,
  busy,
  onView,
  onToggleFavorite,
  onEdit,
  onDelete,
}) => {
  return (
    <article className="card card-border bg-base-100">
      <div className="card-body gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="badge badge-soft badge-primary mb-2">
              {recipe.category}
            </span>
            <h3 className="font-semibold break-words">{recipe.title}</h3>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-square shrink-0"
            disabled={busy}
            aria-pressed={recipe.isFavorite}
            aria-label={
              recipe.isFavorite
                ? `Hapus "${recipe.title}" dari favorit`
                : `Tambahkan "${recipe.title}" ke favorit`
            }
            onClick={() => onToggleFavorite(recipe)}
          >
            <Heart
              size={18}
              className={recipe.isFavorite ? 'fill-error text-error' : ''}
            />
          </button>
        </div>

        {recipe.description && (
          <p className="text-base-content/70 line-clamp-2 text-sm">
            {recipe.description}
          </p>
        )}

        <div className="text-base-content/70 flex gap-4 text-sm">
          <span className="inline-flex items-center gap-1">
            <Clock size={14} />
            {recipe.cookTime} menit
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={14} />
            {recipe.servings} porsi
          </span>
        </div>

        <div className="card-actions mt-auto items-center justify-between">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onView(recipe)}
          >
            Lihat resep
          </button>
          <div className="flex gap-1">
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-square"
              onClick={() => onEdit(recipe)}
              aria-label={`Edit "${recipe.title}"`}
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-square text-error"
              onClick={() => onDelete(recipe)}
              aria-label={`Hapus "${recipe.title}"`}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default RecipeCard
