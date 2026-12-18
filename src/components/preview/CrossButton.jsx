import { X } from 'lucide-react'
import { useSurvey } from '../../context/SurveyContext'
import { marginCss } from '../../utils/styleHelpers'

export default function CrossButton({ onClick }) {
  const { state } = useSurvey()
  const c = state.styles.cross

  if (!c.enabled) return null

  const shapes = {
    classic: { borderRadius: '50%', background: c.fillColor, border: `1px solid ${c.strokeColor}` },
    square: { borderRadius: 8, background: c.fillColor, border: `1px solid ${c.strokeColor}` },
    outline: { borderRadius: '50%', background: 'transparent', border: `2px solid ${c.strokeColor}` },
    minimal: { borderRadius: 0, background: 'transparent', border: 'none' },
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <button
        type="button"
        aria-label="Close"
        onClick={onClick}
        style={{
          width: c.size,
          height: c.size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          padding: 0,
          ...(shapes[c.style] ?? shapes.classic),
          ...marginCss(c.margin),
        }}
      >
        {c.customIcon ? (
          <img
            src={c.customIcon.url}
            alt=""
            style={{ width: '60%', height: '60%', objectFit: 'contain' }}
          />
        ) : (
          <X size={Math.round(c.size * 0.55)} color={c.crossColor} strokeWidth={2.5} />
        )}
      </button>
    </div>
  )
}