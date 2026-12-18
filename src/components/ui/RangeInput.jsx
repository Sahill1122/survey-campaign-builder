import Field from './Field'

export default function RangeInput({ label, value, onChange, min = 0, max = 1, step = 0.05 }) {
  return (
    <Field label={label}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-600"
      />
    </Field>
  )
}