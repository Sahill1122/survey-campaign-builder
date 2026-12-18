import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import Select from '../ui/Select'
import NumberInput from '../ui/NumberInput'

const LAYOUTS = [
  { value: 'radio', label: 'Radio style' },
  { value: 'checkbox', label: 'Checkbox style (multi-select)' },
  { value: 'filled', label: 'Filled option' },
  { value: 'alternative', label: 'Alternative layout (2 columns)' },
]

const heading = 'text-xs font-semibold uppercase tracking-wide text-gray-400'

export default function OptionListStyles() {
  const { state, dispatch } = useSurvey()
  const list = state.styles.optionList

  const set = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: ['optionList', field], value })

  return (
    <Accordion title="Option List Style">
      <h4 className={heading}>Option layout</h4>
      <Select label="Layout" value={list.layout} options={LAYOUTS} onChange={(v) => set('layout', v)} />

      <h4 className={heading}>Dimensions</h4>
      <NumberInput label="Option height (px)" value={list.height} min={20} max={120} onChange={(v) => set('height', v)} />

      <h4 className={heading}>Spacing</h4>
      <div className="grid grid-cols-2 gap-3">
        <NumberInput label="Bullet spacing (px)" value={list.bulletSpacing} max={40} onChange={(v) => set('bulletSpacing', v)} />
        <NumberInput label="Option spacing (px)" value={list.optionSpacing} max={40} onChange={(v) => set('optionSpacing', v)} />
      </div>
      <p className="text-xs text-gray-400">
        Bullet spacing is the gap between the radio/checkbox and the text, so it only shows in the
        Radio and Checkbox layouts.
      </p>

      <h4 className={heading}>Corner radius</h4>
      <NumberInput label="All four corners (px)" value={list.radius} max={60} onChange={(v) => set('radius', v)} />
    </Accordion>
  )
}