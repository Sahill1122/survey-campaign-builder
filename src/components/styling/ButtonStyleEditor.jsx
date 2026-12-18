import { useSurvey } from '../../context/SurveyContext'
import Toggle from '../ui/Toggle'
import ColorInput from '../ui/ColorInput'
import Select from '../ui/Select'
import NumberInput from '../ui/NumberInput'
import SegmentedControl from '../ui/SegmentedControl'
import FourSidesInput, { MARGIN_FIELDS, RADIUS_FIELDS } from '../ui/FourSidesInput'
import { FONT_OPTIONS } from './TextStyleEditor'

const ALIGN_OPTIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
]

const FONT_STYLES = [
  { key: 'bold', label: 'B', css: 'font-bold' },
  { key: 'italic', label: 'I', css: 'italic' },
  { key: 'underline', label: 'U', css: 'underline' },
]

// path example: ['cta']  or  ['thankYou', 'button']
export default function ButtonStyleEditor({ path, style }) {
  const { dispatch } = useSurvey()

  const set = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: [...path, field], value })

  return (
    <div className="space-y-4">
      <Toggle
        label="Occupy full width"
        checked={style.fullWidth}
        onChange={(v) => set('fullWidth', v)}
      />

      <div className="grid grid-cols-3 gap-3">
        <ColorInput label="Border" value={style.borderColor} onChange={(v) => set('borderColor', v)} />
        <ColorInput label="Text" value={style.textColor} onChange={(v) => set('textColor', v)} />
        <ColorInput label="Background" value={style.bgColor} onChange={(v) => set('bgColor', v)} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select label="Font family" value={style.fontFamily} options={FONT_OPTIONS} onChange={(v) => set('fontFamily', v)} />
        <NumberInput label="Font size (px)" value={style.fontSize} min={8} max={40} onChange={(v) => set('fontSize', v)} />
      </div>

      <div>
        <span className="mb-1 block text-xs font-medium text-gray-600">Font style</span>
        <div className="flex gap-2">
          {FONT_STYLES.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => set(t.key, !style[t.key])}
              className={`h-9 w-9 rounded-lg border text-sm transition ${t.css} ${
                style[t.key]
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <NumberInput label="Height (px)" value={style.height} min={20} max={100} onChange={(v) => set('height', v)} />
        <NumberInput label="Border width (px)" value={style.borderWidth} max={10} onChange={(v) => set('borderWidth', v)} />
      </div>

      {/* Width and alignment only matter when the button is NOT full width */}
      {!style.fullWidth && (
        <>
          <NumberInput label="Width (px)" value={style.width} min={60} max={400} onChange={(v) => set('width', v)} />
          <SegmentedControl label="Alignment" value={style.align} options={ALIGN_OPTIONS} onChange={(v) => set('align', v)} />
        </>
      )}

      <FourSidesInput
        label="Corner radius (px)"
        value={style.radius}
        fields={RADIUS_FIELDS}
        onChange={(corner, v) => set('radius', { ...style.radius, [corner]: v })}
      />

      <FourSidesInput
        label="Margin (px)"
        value={style.margin}
        fields={MARGIN_FIELDS}
        onChange={(side, v) => set('margin', { ...style.margin, [side]: v })}
      />
    </div>
  )
}