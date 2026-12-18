export default function SegmentedControl({ label, value, onChange, options }) {
  return (
    <div>
      {label && <span className="block text-xs font-medium text-gray-600 mb-1">{label}</span>}
      <div className="flex overflow-hidden rounded-lg border border-gray-300">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`flex-1 px-3 py-2 text-sm transition ${
              value === o.value
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}