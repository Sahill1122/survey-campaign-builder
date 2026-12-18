import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import AppearanceStyles from './AppearanceStyles'
import TextStyleEditor from './TextStyleEditor'
import OptionListStyles from './OptionListStyles'
import ButtonStyleEditor from './ButtonStyleEditor'
import CrossButtonStyles from './CrossButtonStyles'
import ThankYouStyles from './ThankYouStyles'

const groupTitle = 'pt-3 text-xs font-bold uppercase tracking-wider text-gray-500'

export default function StylingTab() {
  const { state } = useSurvey()
  const s = state.styles

  return (
    <div className="space-y-3">
      <AppearanceStyles />

      <h3 className={groupTitle}>Question page</h3>

      <Accordion title="Question Title Styling">
        <TextStyleEditor path={['title']} style={s.title} showMargin />
      </Accordion>

      <Accordion title="Subtitle Styling">
        <TextStyleEditor path={['subtitle']} style={s.subtitle} showMargin />
      </Accordion>

      <OptionListStyles />

      <Accordion title="Selected Option Styling">
        <TextStyleEditor path={['selected']} style={s.selected} showBox />
      </Accordion>

      <Accordion title="Unselected Option Styling">
        <TextStyleEditor path={['unselected']} style={s.unselected} showBox />
      </Accordion>

      <Accordion title="Additional Comment Styling">
        <TextStyleEditor path={['comment']} style={s.comment} showBox />
      </Accordion>

      <Accordion title="CTA Button Styling">
        <ButtonStyleEditor path={['cta']} style={s.cta} />
      </Accordion>

      <CrossButtonStyles />

      <h3 className={groupTitle}>Thank You page</h3>

      <ThankYouStyles />
    </div>
  )
}