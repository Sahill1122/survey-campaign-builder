import { Minus, Plus } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'

const MIN = 1
const MAX = 10

export default function IntroSection() {
  const { state, dispatch } = useSurvey()
  const { pageCount } = state.content

  const setCount = (count) => dispatch({ type: 'SET_PAGE_COUNT', count })

  const stepBtn =
    'flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <Accordion title="Introduction Page" defaultOpen>
      <div>
        <span className="mb-1 block text-xs font-medium text-gray-600">
          Number of survey pages
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={stepBtn}
            disabled={pageCount <= MIN}
            onClick={() => setCount(pageCount - 1)}
            aria-label="Remove a page"
          >
            <Minus size={16} />
          </button>

          <input
            type="number"
            min={MIN}
            max={MAX}
            value={pageCount}
            onChange={(e) => {
              if (e.target.value !== '') setCount(e.target.value)
            }}
            className="h-10 w-20 rounded-lg border border-gray-300 text-center text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <button
            type="button"
            className={stepBtn}
            disabled={pageCount >= MAX}
            onClick={() => setCount(pageCount + 1)}
            aria-label="Add a page"
          >
            <Plus size={16} />
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Each survey page is one question (from {MIN} to {MAX}). Lowering the number removes
          the last questions.
        </p>
      </div>
    </Accordion>
  )
}