import { Eye } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import Accordion from '../ui/Accordion'
import TextInput from '../ui/TextInput'
import Toggle from '../ui/Toggle'
import Select from '../ui/Select'
import FileUpload from '../ui/FileUpload'

const REDIRECT_OPTIONS = [
  { value: 'close', label: 'Close popup' },
  { value: 'url', label: 'Open a URL' },
  { value: 'next', label: 'Next survey (mock)' },
]

export default function ThankYouSection() {
  const { state, dispatch } = useSurvey()
  const { thankYou, questions } = state.content

  const update = (field, value) => dispatch({ type: 'UPDATE_THANKYOU', field, value })

  return (
    <Accordion title="Thank You Page">
      <Toggle
        label="Enable Thank You page"
        checked={thankYou.enabled}
        onChange={(v) => update('enabled', v)}
      />

      {thankYou.enabled && (
        <>
          <FileUpload
            label="Upload media"
            value={thankYou.media}
            onChange={(media) => update('media', media)}
          />

          <TextInput
            label="Title"
            value={thankYou.title}
            onChange={(v) => update('title', v)}
          />

          <TextInput
            label="Subtitle (description)"
            value={thankYou.subtitle}
            multiline
            onChange={(v) => update('subtitle', v)}
          />

          <TextInput
            label="CTA button text"
            value={thankYou.ctaText}
            onChange={(v) => update('ctaText', v)}
          />

          <Select
            label="Redirect"
            value={thankYou.redirectType}
            options={REDIRECT_OPTIONS}
            onChange={(v) => update('redirectType', v)}
          />

          {thankYou.redirectType === 'url' && (
            <TextInput
              label="URL"
              value={thankYou.redirectUrl}
              placeholder="https://example.com"
              onChange={(v) => update('redirectUrl', v)}
            />
          )}

          <button
            type="button"
            onClick={() => dispatch({ type: 'SET_PREVIEW_PAGE', page: questions.length })}
            className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-blue-600"
          >
            <Eye size={14} /> Show this page in preview
          </button>
        </>
      )}
    </Accordion>
  )
}