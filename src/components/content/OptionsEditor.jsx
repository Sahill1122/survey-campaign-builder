import { Plus, Trash2 } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'

export default function OptionsEditor({ question }) {
  const { dispatch } = useSurvey()
  const canDelete = question.options.length > 2 // minimum 2 options

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-800">Options</h4>
        <span className="text-xs text-gray-400">Minimum 2</span>
      </div>

      {question.options.map((option, i) => (
        <div key={option.id} className="flex items-center gap-2">
          <input
            type="text"
            value={option.text}
            placeholder={`Option ${i + 1}`}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_OPTION',
                questionId: question.id,
                optionId: option.id,
                text: e.target.value,
              })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="button"
            disabled={!canDelete}
            title={canDelete ? 'Delete option' : 'A question needs at least 2 options'}
            aria-label="Delete option"
            onClick={() =>
              dispatch({
                type: 'DELETE_OPTION',
                questionId: question.id,
                optionId: option.id,
              })
            }
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() => dispatch({ type: 'ADD_OPTION', questionId: question.id })}
        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
      >
        <Plus size={16} /> Add option
      </button>
    </div>
  )
}