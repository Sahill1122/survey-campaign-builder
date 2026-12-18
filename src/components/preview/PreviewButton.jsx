import { ALIGN_TO_FLEX, fontCss, marginCss, radiusCss } from '../../utils/styleHelpers'

export default function PreviewButton({ style, onClick, children }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: ALIGN_TO_FLEX[style.align],
        ...marginCss(style.margin),
      }}
    >
      <button
        type="button"
        onClick={onClick}
        style={{
          ...fontCss(style),
          ...radiusCss(style.radius),
          width: style.fullWidth ? '100%' : style.width,
          maxWidth: '100%',
          height: style.height,
          color: style.textColor,
          backgroundColor: style.bgColor,
          borderColor: style.borderColor,
          borderWidth: style.borderWidth,
          borderStyle: 'solid',
          cursor: 'pointer',
        }}
      >
        {children}
      </button>
    </div>
  )
}