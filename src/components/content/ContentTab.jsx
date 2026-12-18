import { useSurvey } from '../../context/SurveyContext'
import IntroSection from './IntroSection'
import QuestionSection from './QuestionSection'
import ThankYouSection from './ThankYouSection'

export default function ContentTab() {
  const { state } = useSurvey()
  const { questions } = state.content

  return (
    <div className="space-y-3">
      <IntroSection />

      {/* One section per survey page. The key must be the id, not the index */}
      {questions.map((q, i) => (
        <QuestionSection key={q.id} question={q} index={i} />
      ))}

      <ThankYouSection />
    </div>
  )
}