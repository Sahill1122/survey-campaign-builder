import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import Toggle from '../ui/Toggle'
import Select from '../ui/Select'
import ColorInput from '../ui/ColorInput'
import NumberInput from '../ui/NumberInput'
import FileUpload from '../ui/FileUpload'
import FourSidesInput, { MARGIN_FIELDS } from '../ui/FourSidesInput'
import { CROSS_STYLES } from '../../utils/styleHelpers'

export default function CrossButtonStyles() {
  const { state, dispatch } = useSurvey()
  const c = state.styles.cross

  const set = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: ['cross', field], value })

  return (
    <Accordion title="Cross Button Styling">
      <Toggle label="Show cross button" checked={c.enabled} onChange={(v) => set('enabled', v)} />

      {c.enabled && (
        <>
          <Select label="Cross button style" value={c.style} options={CROSS_STYLES} onChange={(v) => set('style', v)} />

          <FileUpload
            label="Upload custom cross icon"
            value={c.customIcon}
            allowed={['png', 'jpg', 'jpeg', 'svg']}
            maxSizeMB={1}
            onChange={(icon) => set('customIcon', icon)}
          />

          <div className="grid grid-cols-3 gap-3">
            <ColorInput label="Cross" value={c.crossColor} onChange={(v) => set('crossColor', v)} />
            <ColorInput label="Fill" value={c.fillColor} onChange={(v) => set('fillColor', v)} />
            <ColorInput label="Stroke" value={c.strokeColor} onChange={(v) => set('strokeColor', v)} />
          </div>
          <p className="text-xs text-gray-400">
            A custom icon keeps its own colors. The Minimal style has no fill or stroke.
          </p>

          <NumberInput label="Size (px)" value={c.size} min={16} max={60} onChange={(v) => set('size', v)} />

          <FourSidesInput
            label="Margin (px)"
            value={c.margin}
            fields={MARGIN_FIELDS}
            onChange={(side, v) => set('margin', { ...c.margin, [side]: v })}
          />
        </>
      )}
    </Accordion>
  )
}