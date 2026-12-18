import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import NumberInput from '../ui/NumberInput'
import FourSidesInput, { MARGIN_FIELDS } from '../ui/FourSidesInput'
import TextStyleEditor from './TextStyleEditor'
import ButtonStyleEditor from './ButtonStyleEditor'

export default function ThankYouStyles() {
  const { state, dispatch } = useSurvey()
  const ty = state.styles.thankYou

  const setImage = (field, value) =>
    dispatch({ type: 'SET_STYLE', path: ['thankYou', 'image', field], value })

  return (
    <>
      <Accordion title="Thank You: Title">
        <TextStyleEditor path={['thankYou', 'title']} style={ty.title} showMargin />
      </Accordion>

      <Accordion title="Thank You: Subtitle">
        <TextStyleEditor path={['thankYou', 'subtitle']} style={ty.subtitle} showMargin />
      </Accordion>

      <Accordion title="Thank You: Image Styling">
        <div className="grid grid-cols-2 gap-3">
          <NumberInput label="Width (px)" value={ty.image.width} min={20} max={300} onChange={(v) => setImage('width', v)} />
          <NumberInput label="Height (px)" value={ty.image.height} min={20} max={300} onChange={(v) => setImage('height', v)} />
        </div>
        <FourSidesInput
          label="Margin (px)"
          value={ty.image.margin}
          fields={MARGIN_FIELDS}
          onChange={(side, v) => setImage('margin', { ...ty.image.margin, [side]: v })}
        />
      </Accordion>

      <Accordion title="Thank You: Button Styling">
        <ButtonStyleEditor path={['thankYou', 'button']} style={ty.button} />
      </Accordion>
    </>
  )
}