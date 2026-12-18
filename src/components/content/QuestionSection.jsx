import { Eye } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import TextInput from '../ui/TextInput'
import Toggle from '../ui/Toggle'
import OptionsEditor from './OptionsEditor'
import LogicEditor from './LogicEditor'

export default function QuestionSection({ question, index }) {
  const { dispatch } = useSurvey()

  const update = (field, value) =>
    dispatch({ type: 'UPDATE_QUESTION', questionId: question.id, field, value })

  return (
    <Accordion title={`Question ${index + 1}`} defaultOpen={index === 0}>
      <TextInput
        label="Title"
        value={question.title}
        onChange={(v) => update('title', v)}
      />

      <TextInput
        label="Subtitle (description)"
        value={question.subtitle}
        multiline
        onChange={(v) => update('subtitle', v)}
      />

      <OptionsEditor question={question} />

      <Toggle
        label="Additional comments"
        checked={question.allowComments}
        onChange={(v) => update('allowComments', v)}
      />

      <LogicEditor question={question} />

      <TextInput
        label="Submit button text"
        value={question.submitText}
        onChange={(v) => update('submitText', v)}
      />

      <button
        type="button"
        onClick={() => dispatch({ type: 'SET_PREVIEW_PAGE', page: index })}
        className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-blue-600"
      >
        <Eye size={14} /> Show this page in preview
      </button>
    </Accordion>
  )
}