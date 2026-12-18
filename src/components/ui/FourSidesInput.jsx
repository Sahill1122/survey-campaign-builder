export default function FourSidesInput({ label, value, onChange, fields }) {
  // fields example: [{ key: 'top', label: 'Top' }, ...]
  return (
    <div>
      {label && <span className="block text-xs font-medium text-gray-600 mb-1">{label}</span>}
      <div className="grid grid-cols-4 gap-2">
        {fields.map((f) => (
          <label key={f.key} className="block">
            <input
              type="number"
              min={0}
              value={value[f.key]}
              onChange={(e) => onChange(f.key, Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <span className="mt-0.5 block text-center text-[10px] text-gray-500">{f.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

// Ready-made field lists so we don't retype them
export const MARGIN_FIELDS = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
]

export const RADIUS_FIELDS = [
  { key: 'tl', label: 'TL' },
  { key: 'tr', label: 'TR' },
  { key: 'bl', label: 'BL' },
  { key: 'br', label: 'BR' },
]