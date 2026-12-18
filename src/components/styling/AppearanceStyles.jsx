import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import ColorInput from '../ui/ColorInput'
import NumberInput from '../ui/NumberInput'
import RangeInput from '../ui/RangeInput'
import FourSidesInput, { RADIUS_FIELDS } from '../ui/FourSidesInput'

const heading = 'text-xs font-semibold uppercase tracking-wide text-gray-400'

export default function AppearanceStyles() {
  const { state, dispatch } = useSurvey()
  const a = state.styles.appearance

  const set = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: ['appearance', field], value })

  return (
    <Accordion title="Appearance" defaultOpen>
      <h4 className={heading}>Colors</h4>
      <ColorInput label="Background color" value={a.bgColor} onChange={(v) => set('bgColor', v)} />

      <h4 className={heading}>Corner radius</h4>
      <FourSidesInput
        value={a.radius}
        fields={RADIUS_FIELDS}
        onChange={(corner, v) => set('radius', { ...a.radius, [corner]: v })}
      />

      <h4 className={heading}>Display</h4>
      <NumberInput
        label="Delay (seconds)"
        value={a.delay}
        min={0}
        max={30}
        step={0.5}
        onChange={(v) => set('delay', v)}
      />

      <h4 className={heading}>Backdrop</h4>
      <ColorInput label="Backdrop color" value={a.backdropColor} onChange={(v) => set('backdropColor', v)} />
      <RangeInput
        label={`Backdrop opacity (${Math.round(a.backdropOpacity * 100)}%)`}
        value={a.backdropOpacity}
        onChange={(v) => set('backdropOpacity', v)}
      />
    </Accordion>
  )
}