export default function Field({ label, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      {label && (
        <span className="block text-xs font-medium text-gray-600 mb-1">{label}</span>
      )}
      {children}
    </label>
  )
}