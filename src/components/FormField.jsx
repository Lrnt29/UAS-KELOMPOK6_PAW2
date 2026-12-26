/**
 * Pembungkus satu field form: label mengambang + pesan error.
 * `id` harus sama dengan id pada input di dalam `children`.
 */
const FormField = ({ id, label, error, children }) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="floating-label" htmlFor={id}>
        <span>{label}</span>
        {children}
      </label>
      {error && (
        <p id={`${id}-error`} className="text-error text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
