import { useState } from 'react'
import { useSurvey } from '../../context/SurveyContext'
import { radiusCss } from '../../utils/styleHelpers'
import CrossButton from './CrossButton'
import QuestionView from './QuestionView'
import ThankYouView from './ThankYouView'

export default function SurveyPopup({ visible, onClose, onRestart }) {
  const { state, dispatch } = useSurvey()
  const { questions, thankYou } = state.content
  const a = state.styles.appearance

  // What the "visitor" picks or types in the preview (not saved in the main state)
  const [answers, setAnswers] = useState({}) // { questionId: [optionId, ...] }
  const [comments, setComments] = useState({}) // { questionId: 'text' }

  // Which page are we on? Last page = Thank You (if enabled)
  const lastPage = thankYou.enabled ? questions.length : questions.length - 1
  const page = Math.min(state.previewPage, lastPage)
  const isThankYou = thankYou.enabled && page === questions.length
  const question = questions[page]

  const goTo = (p) => dispatch({ type: 'SET_PREVIEW_PAGE', page: p })
  const finish = () => (thankYou.enabled ? goTo(questions.length) : onClose())

  const selectOption = (q, optionId) =>
    setAnswers((prev) => {
      const current = prev[q.id] ?? []
      if (state.styles.optionList.layout === 'checkbox') {
        // checkbox style: many answers allowed
        return {
          ...prev,
          [q.id]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        }
      }
      return { ...prev, [q.id]: [optionId] } // other styles: one answer
    })

  // Runs when the visitor clicks Submit. This is where LOGIC works.
  const submit = (q, index) => {
    const picked = answers[q.id] ?? []
    const rule = q.logic.find((r) => picked.includes(r.optionId))
    const target = rule ? rule.goTo : 'next'

    const goNext = () => (index + 1 < questions.length ? goTo(index + 1) : finish())

    if (target === 'end') return onClose()
    if (target === 'thankyou') return finish()
    if (target === 'next') return goNext()

    const targetIndex = questions.findIndex((x) => x.id === target)
    return targetIndex === -1 ? goNext() : goTo(targetIndex)
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-4 pb-4 pt-8"
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: a.backdropColor,
          opacity: visible ? a.backdropOpacity : 0,
          transition: 'opacity 300ms',
        }}
      />

      {/* Popup card */}
      <div
        className="relative max-h-full w-full overflow-y-auto"
        style={{
          backgroundColor: a.bgColor,
          ...radiusCss(a.radius),
          padding: 16,
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1)' : 'scale(0.95)',
          transition: 'opacity 300ms, transform 300ms',
        }}
      >
        <CrossButton onClick={onClose} />

        {isThankYou ? (
          <ThankYouView onClose={onClose} onRestart={onRestart} />
        ) : (
          <QuestionView
            question={question}
            selected={answers[question.id] ?? []}
            onSelect={(optionId) => selectOption(question, optionId)}
            comment={comments[question.id] ?? ''}
            onComment={(text) => setComments((prev) => ({ ...prev, [question.id]: text }))}
            onSubmit={() => submit(question, page)}
          />
        )}
      </div>
    </div>
  )
}