import { Plus, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import {
  useLoaderData,
  useNavigation,
  useRevalidator,
  useRouteLoaderData,
  useSearchParams,
} from 'react-router'

import ConfirmModal from '../../components/ConfirmModal'
import RecipeCard from '../../components/RecipeCard'
import RecipeDetailModal from '../../components/RecipeDetailModal'
import RecipeFormModal from '../../components/RecipeFormModal'
import SummaryStats from '../../components/SummaryStats'
import { RECIPE_CATEGORIES } from '../../utils/categories'
import { getErrorMessage } from '../../utils/error'
import http from '../../utils/http'

const TABS = [
  { value: 'all', label: 'Semua' },
  { value: 'favorite', label: 'Favorit' },
]

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const { items, summary } = useLoaderData()
  const { revalidate } = useRevalidator()
  const navigation = useNavigation()
  const [searchParams, setSearchParams] = useSearchParams()

  const onlyFavorite = searchParams.get('favorite') === 'true'
  const category = searchParams.get('category') ?? ''
  const keyword = searchParams.get('q') ?? ''
  const isFiltering = onlyFavorite || category !== '' || keyword !== ''
  const isLoading = navigation.state === 'loading'

  const [form, setForm] = useState({ open: false, recipe: null })
  const [detail, setDetail] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')
  const searchTimer = useRef(null)

  useEffect(() => () => clearTimeout(searchTimer.current), [])

  const updateParam = (key, value) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)

        if (value) {
          next.set(key, value)
        } else {
          next.delete(key)
        }

        return next
      },
      { replace: true }
    )
  }

  const handleSearch = (event) => {
    const value = event.target.value.trim()

    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => updateParam('q', value), 300)
  }

  const handleToggleFavorite = async (recipe) => {
    setBusyId(recipe._id)
    setActionError('')

    try {
      await http.patch(`/recipes/${recipe._id}/favorite`)
      await revalidate()
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    setActionError('')

    try {
      await http.delete(`/recipes/${deleteTarget._id}`)
      setDeleteTarget(null)
      await revalidate()
    } catch (error) {
      setDeleteTarget(null)
      setActionError(getErrorMessage(error))
    } finally {
      setIsDeleting(false)
    }
  }

  const handleSaved = async () => {
    setForm({ open: false, recipe: null })
    await revalidate()
  }

  const openAddForm = () => setForm({ open: true, recipe: null })
  const openEditForm = (recipe) => {
    setDetail(null)
    setForm({ open: true, recipe })
  }
  const closeForm = () => setForm({ open: false, recipe: null })
  const closeDetail = () => setDetail(null)
  const closeDelete = () => setDeleteTarget(null)

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Halo, {currentUser?.name}</h1>
          <p className="text-base-content/70">
            Kumpulkan dan kelola resep favoritmu di sini.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddForm}>
          <Plus size={18} />
          Tambah Resep
        </button>
      </header>

      <SummaryStats summary={summary} />

      <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" className="tabs tabs-box w-fit">
            {TABS.map((tab) => {
              const active = (tab.value === 'favorite') === onlyFavorite

              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tab ${active ? 'tab-active' : ''}`}
                  onClick={() =>
                    updateParam(
                      'favorite',
                      tab.value === 'favorite' ? 'true' : ''
                    )
                  }
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <select
            className="select w-full sm:w-48"
            aria-label="Filter kategori"
            value={category}
            onChange={(event) => updateParam('category', event.target.value)}
          >
            <option value="">Semua kategori</option>
            {RECIPE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <label className="input w-full lg:max-w-xs">
          <Search size={16} className="opacity-60" />
          <input
            type="search"
            className="grow"
            placeholder="Cari nama resep atau bahan"
            aria-label="Cari resep"
            defaultValue={keyword}
            onChange={handleSearch}
          />
        </label>
      </section>

      {actionError && (
        <div role="alert" className="alert alert-error alert-soft">
          <span>{actionError}</span>
        </div>
      )}

      <section
        aria-live="polite"
        className={`transition-opacity ${isLoading ? 'opacity-60' : ''}`}
      >
        {items.length === 0 ? (
          <div className="border-base-300 text-base-content/70 rounded-box border border-dashed p-10 text-center">
            {isFiltering ? (
              <p>Tidak ada resep yang cocok dengan filter atau pencarianmu.</p>
            ) : (
              <>
                <p className="text-lg font-semibold">Belum ada resep</p>
                <p className="text-sm">
                  Klik &quot;Tambah Resep&quot; untuk mulai mengoleksi.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                busy={busyId === recipe._id}
                onView={setDetail}
                onToggleFavorite={handleToggleFavorite}
                onEdit={openEditForm}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </section>

      {form.open && (
        <RecipeFormModal
          recipe={form.recipe}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}

      {detail && (
        <RecipeDetailModal
          recipe={detail}
          onClose={closeDetail}
          onEdit={openEditForm}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Hapus resep?"
          message={`Resep "${deleteTarget.title}" akan dihapus permanen.`}
          isLoading={isDeleting}
          onConfirm={handleDelete}
          onCancel={closeDelete}
        />
      )}
    </div>
  )
}

export default Home
