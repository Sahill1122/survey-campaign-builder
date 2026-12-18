import { Check } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import { boxCss, textCss } from '../../utils/styleHelpers'
import PreviewButton from './PreviewButton'

// The small circle (radio) or square (checkbox) in front of an option
function Bullet({ round, selected, color }) {
  return (
    <span
      style={{
        width: 18,
        height: 18,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `2px solid ${color}`,
        borderRadius: round ? '50%' : 4,
      }}
    >
      {selected &&
        (round ? (
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
        ) : (
          <Check size={12} color={color} strokeWidth={3} />
        ))}
    </span>
  )
}

export default function QuestionView({
  question,
  selected,
  onSelect,
  comment,
  onComment,
  onSubmit,
}) {
  const { state } = useSurvey()
  const { title, subtitle, optionList: list, selected: sel, unselected: unsel, comment: cm, cta } =
    state.styles

  const hasBullet = list.layout === 'radio' || list.layout === 'checkbox'
  const isGrid = list.layout === 'alternative' // two columns

  return (
    <div>
      <h2 style={textCss(title)}>{question.title}</h2>
      <p style={textCss(subtitle)}>{question.subtitle}</p>

      {/* Options */}
      <div
        style={
          isGrid
            ? { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: list.optionSpacing }
            : { display: 'flex', flexDirection: 'column', gap: list.optionSpacing }
        }
      >
        {question.options.map((option) => {
          const isSelected = selected.includes(option.id)
          const s = isSelected ? sel : unsel

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              style={{
                ...boxCss(s),
                borderRadius: list.radius,
                minHeight: list.height,
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isGrid ? 'center' : 'flex-start',
                gap: list.bulletSpacing,
                padding: '6px 12px',
                cursor: 'pointer',
              }}
            >
              {hasBullet && (
                <Bullet
                  round={list.layout === 'radio'}
                  selected={isSelected}
                  color={s.borderColor}
                />
              )}
              <span style={{ flex: 1, textAlign: s.align }}>{option.text}</span>
            </button>
          )
        })}
      </div>

      {/* Additional comments (only when the toggle is on) */}
      {question.allowComments && (
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => onComment(e.target.value)}
          placeholder="Additional comments..."
          style={{
            ...boxCss(cm),
            width: '100%',
            marginTop: 12,
            padding: '8px 12px',
            borderRadius: 8,
            resize: 'none',
            outline: 'none',
          }}
        />
      )}

      <PreviewButton style={cta} onClick={onSubmit}>
        {question.submitText}
      </PreviewButton>
    </div>
  )
}