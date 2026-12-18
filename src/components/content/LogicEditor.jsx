import { Plus, Trash2 } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import Select from '../ui/Select'

export default function LogicEditor({ question }) {
  const { state, dispatch } = useSurvey()
  const { questions, thankYou } = state.content

  // Where can a rule send the user?
  const targets = [
    { value: 'next', label: 'Next question' },
    ...questions
      .filter((q) => q.id !== question.id)
      .map((q) => ({ value: q.id, label: `Question ${questions.indexOf(q) + 1}` })),
    ...(thankYou.enabled ? [{ value: 'thankyou', label: 'Thank You page' }] : []),
    { value: 'end', label: 'End survey' },
  ]

  const optionChoices = question.options.map((o) => ({
    value: o.id,
    label: o.text || '(empty option)',
  }))

  const update = (logicId, field, value) =>
    dispatch({ type: 'UPDATE_LOGIC', questionId: question.id, logicId, field, value })

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-gray-800">Logic</h4>

      {question.logic.length === 0 && (
        <p className="text-xs text-gray-500">
          No conditions yet. Without one, the survey goes to the next question.
        </p>
      )}

      {question.logic.map((rule) => {
        // If the target question was removed, show "Next question" instead of a wrong value
        const safeGoTo = targets.some((t) => t.value === rule.goTo) ? rule.goTo : 'next'

        return (
          <div key={rule.id} className="space-y-2 rounded-lg bg-gray-50 p-3">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Select
                  label="If answer is"
                  value={rule.optionId}
                  options={optionChoices}
                  onChange={(v) => update(rule.id, 'optionId', v)}
                />
              </div>
              <button
                type="button"
                aria-label="Delete condition"
                onClick={() =>
                  dispatch({
                    type: 'DELETE_LOGIC',
                    questionId: question.id,
                    logicId: rule.id,
                  })
                }
                className="mb-0.5 rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <Select
              label="Then go to"
              value={safeGoTo}
              options={targets}
              onChange={(v) => update(rule.id, 'goTo', v)}
            />
          </div>
        )
      })}

      <button
        type="button"
        onClick={() => dispatch({ type: 'ADD_LOGIC', questionId: question.id })}
        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
      >
        <Plus size={16} /> Add condition
      </button>
    </div>
  )
}