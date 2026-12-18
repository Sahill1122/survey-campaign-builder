import { useSurvey } from '../../context/SurveyContext'
import ColorInput from '../ui/ColorInput'
import Select from '../ui/Select'
import NumberInput from '../ui/NumberInput'
import SegmentedControl from '../ui/SegmentedControl'
import FourSidesInput, { MARGIN_FIELDS } from '../ui/FourSidesInput'

export const FONT_OPTIONS = [
  { value: 'Inter, sans-serif', label: 'Inter' },
  { value: 'Poppins, sans-serif', label: 'Poppins' },
  { value: 'Roboto, sans-serif', label: 'Roboto' },
  { value: '"Playfair Display", serif', label: 'Playfair Display' },
  { value: 'Arial, sans-serif', label: 'Arial' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: 'Verdana, sans-serif', label: 'Verdana' },
  { value: '"Courier New", monospace', label: 'Courier New' },
  { value: '"Times New Roman", serif', label: 'Times New Roman' },
]

const WEIGHT_OPTIONS = [
  { value: 300, label: 'Light (300)' },
  { value: 400, label: 'Regular (400)' },
  { value: 500, label: 'Medium (500)' },
  { value: 600, label: 'Semi Bold (600)' },
  { value: 700, label: 'Bold (700)' },
  { value: 800, label: 'Extra Bold (800)' },
]

const ALIGN_OPTIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
]

/*
  Props:
  - path:   where this style lives in state, e.g. ['title'] or ['thankYou', 'title']
  - style:  the current style object at that path
  - show:   which groups of fields to display (so we can reuse it everywhere)
*/
export default function TextStyleEditor({
  path,
  style,
  showMargin = false,
  showBox = false, // border color, text color, background, border width
}) {
  const { dispatch } = useSurvey()

  // One helper: change a single field of this style
  const set = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: [...path, field], value })

  // Toggle for bold / italic / underline
  const toggleStyles = [
    { key: 'bold', label: 'B' },
    { key: 'italic', label: 'I' },
    { key: 'underline', label: 'U' },
  ]

  return (
    <div className="space-y-4">
      {showBox ? (
        <div className="grid grid-cols-2 gap-3">
          <ColorInput label="Border color" value={style.borderColor} onChange={(v) => set('borderColor', v)} />
          <ColorInput label="Text color" value={style.textColor} onChange={(v) => set('textColor', v)} />
          <ColorInput label="Background" value={style.bgColor} onChange={(v) => set('bgColor', v)} />
          <NumberInput label="Border width" value={style.borderWidth} max={10} onChange={(v) => set('borderWidth', v)} />
        </div>
      ) : (
        <ColorInput label="Color" value={style.color} onChange={(v) => set('color', v)} />
      )}

      <div className="grid grid-cols-2 gap-3">
        <Select label="Font family" value={style.fontFamily} options={FONT_OPTIONS} onChange={(v) => set('fontFamily', v)} />
        <NumberInput label="Font size (px)" value={style.fontSize} min={8} max={60} onChange={(v) => set('fontSize', v)} />
      </div>

      {'fontWeight' in style && (
        <Select
          label="Font weight"
          value={style.fontWeight}
          options={WEIGHT_OPTIONS}
          onChange={(v) => set('fontWeight', Number(v))}
        />
      )}

      <div>
        <span className="block text-xs font-medium text-gray-600 mb-1">Font style</span>
        <div className="flex gap-2">
          {toggleStyles.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => set(t.key, !style[t.key])}
              className={`h-9 w-9 rounded-lg border text-sm transition ${
                style[t.key]
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              } ${t.key === 'bold' ? 'font-bold' : ''} ${t.key === 'italic' ? 'italic' : ''} ${
                t.key === 'underline' ? 'underline' : ''
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <SegmentedControl label="Alignment" value={style.align} options={ALIGN_OPTIONS} onChange={(v) => set('align', v)} />

      {showMargin && (
        <FourSidesInput
          label="Margin (px)"
          value={style.margin}
          fields={MARGIN_FIELDS}
          onChange={(side, v) => set('margin', { ...style.margin, [side]: v })}
        />
      )}
    </div>
  )
}