import { useEffect, useState } from 'react'
import Field from './Field'

export default function NumberInput({ label, value, onChange, min = 0, max = 999, step = 1 }) {
  // Keep what the user is typing as text, so the box can be empty while typing
  const [text, setText] = useState(String(value))

  // If the value changes from outside, update the box
  useEffect(() => {
    setText((prev) => (Number(prev) === value ? prev : String(value)))
  }, [value])

  const handleChange = (e) => {
    const raw = e.target.value
    setText(raw)
    const n = Number(raw)
    // Update the preview live, but only for valid numbers
    if (raw !== '' && !Number.isNaN(n) && n >= min && n <= max) onChange(n)
  }

  // When leaving the box: fix empty or out-of-range values
  const handleBlur = () => {
    const n = Number(text)
    if (text.trim() === '' || Number.isNaN(n)) {
      setText(String(value))
      return
    }
    const clamped = Math.min(max, Math.max(min, n))
    setText(String(clamped))
    onChange(clamped)
  }

  return (
    <Field label={label}>
      <input
        type="number"
        value={text}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
        onBlur={handleBlur}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </Field>
  )
}