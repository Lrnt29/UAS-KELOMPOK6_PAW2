import { useEffect, useRef } from 'react'

const ConfirmModal = ({
  title,
  message,
  confirmLabel = 'Hapus',
  isLoading,
  onConfirm,
  onCancel,
}) => {
  const cancelRef = useRef(null)

  // Fokus awal ke "Batal": pilihan paling aman untuk aksi yang menghapus data
  useEffect(() => {
    cancelRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isLoading) onCancel()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLoading, onCancel])

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="modal-box">
        <h3 id="confirm-title" className="text-lg font-bold">
          {title}
        </h3>
        <p className="py-4">{message}</p>
        <div className="modal-action">
          <button
            ref={cancelRef}
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            disabled={isLoading}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn btn-error"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? (
              <span
                className="loading loading-spinner loading-xs"
                aria-hidden="true"
              ></span>
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
      <div
        className="modal-backdrop"
        onClick={isLoading ? undefined : onCancel}
      ></div>
    </div>
  )
}

export default ConfirmModal
