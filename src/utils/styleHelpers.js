// margin: { top, right, bottom, left } -> CSS
export const marginCss = (m) => ({
  margin: `${m.top}px ${m.right}px ${m.bottom}px ${m.left}px`,
})

// radius: { tl, tr, bl, br } -> CSS.
// Careful: CSS wants the order TL, TR, BR, BL (not BL, BR)
export const radiusCss = (r) => ({
  borderRadius: `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px`,
})

// Font settings shared by every text element
export const fontCss = (s) => ({
  fontFamily: s.fontFamily,
  fontSize: s.fontSize,
  fontWeight: s.bold ? 700 : (s.fontWeight ?? 400),
  fontStyle: s.italic ? 'italic' : 'normal',
  textDecoration: s.underline ? 'underline' : 'none',
})

// For title / subtitle style objects
export const textCss = (s) => ({
  ...fontCss(s),
  color: s.color,
  textAlign: s.align,
  ...marginCss(s.margin),
})

// For option boxes and the comment box
export const boxCss = (s) => ({
  ...fontCss(s),
  color: s.textColor,
  backgroundColor: s.bgColor,
  borderColor: s.borderColor,
  borderWidth: s.borderWidth,
  borderStyle: 'solid',
  textAlign: s.align,
})

// left / center / right -> flexbox words
export const ALIGN_TO_FLEX = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
}

// Cross button designs (used by the preview now and the Styling tab in Step 7)
export const CROSS_STYLES = [
  { value: 'classic', label: 'Classic circle' },
  { value: 'square', label: 'Rounded square' },
  { value: 'outline', label: 'Outline circle' },
  { value: 'minimal', label: 'Minimal' },
]