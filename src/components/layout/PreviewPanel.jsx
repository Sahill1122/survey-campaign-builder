import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import PhoneFrame from '../preview/PhoneFrame'
import SurveyPopup from '../preview/SurveyPopup'

export default function PreviewPanel() {
  const { state, dispatch } = useSurvey()
  const { questions, thankYou } = state.content
  const delay = state.styles.appearance.delay

  const [visible, setVisible] = useState(false) // is the popup shown?
  const [replayKey, setReplayKey] = useState(0) // changing it resets the popup

  // Show the popup again whenever the preview page changes
  useEffect(() => {
    setVisible(true)
  }, [state.previewPage])

  // DELAY: popup appears after "delay" seconds
  useEffect(() => {
    setVisible(false)
    const timer = setTimeout(() => setVisible(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [delay, replayKey])

  const restart = () => {
    setVisible(false)
    dispatch({ type: 'SET_PREVIEW_PAGE', page: 0 })
    setReplayKey((k) => k + 1)
  }

  // Buttons above the phone: Q1, Q2 ... Thank You
  const pages = [
    ...questions.map((_, i) => ({ id: i, label: `Q${i + 1}` })),
    ...(thankYou.enabled ? [{ id: questions.length, label: 'Thank You' }] : []),
  ]
  const activePage = Math.min(state.previewPage, pages.length - 1)

  return (
    <main className="flex-1 md:h-screen md:overflow-y-auto">
      <div className="flex min-h-full flex-col items-center justify-center gap-4 p-4">
        {/* Page switcher */}
        <div className="flex flex-wrap justify-center gap-2">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {dispatch({ type: 'SET_PREVIEW_PAGE', page: p.id })
              setVisible(true)
            }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                activePage === p.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <PhoneFrame>
          <SurveyPopup
            key={replayKey}
            visible={visible}
            onClose={() => setVisible(false)}
            onRestart={restart}
          />
        </PhoneFrame>

        <button
          type="button"
          onClick={restart}
          className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
        >
          <RotateCcw size={14} /> Restart preview
        </button>
      </div>
    </main>
  )
}