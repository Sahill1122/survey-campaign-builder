// Makes a unique id for every question/option (used as React "key")
export const createId = () =>
  globalThis.crypto?.randomUUID?.() ?? `id-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`

// Creates one new question with default values
export const createQuestion = (index = 0) => ({
  id: createId(),
  title: `Question ${index + 1} title`,
  subtitle: 'Add a short description here',
  options: [
    { id: createId(), text: 'Option 1' },
    { id: createId(), text: 'Option 2' },
  ],
  allowComments: false,
  logic: [], // each item: { id, optionId, goTo }
  submitText: 'Submit',
})

// Default style for a title / subtitle
const textStyle = (overrides = {}) => ({
  color: '#111827',
  fontFamily: 'Inter, sans-serif',
  fontSize: 20,
  fontWeight: 700,
  bold: false,
  italic: false,
  underline: false,
  align: 'left',
  margin: { top: 0, right: 0, bottom: 8, left: 0 },
  ...overrides,
})

// Default style for options and the comment box
const boxStyle = (overrides = {}) => ({
  borderColor: '#d1d5db',
  textColor: '#111827',
  bgColor: '#ffffff',
  borderWidth: 1,
  fontFamily: 'Inter, sans-serif',
  fontSize: 14,
  fontWeight: 400,
  bold: false,
  italic: false,
  underline: false,
  align: 'left',
  ...overrides,
})

// Default style for buttons
const buttonStyle = (overrides = {}) => ({
  fullWidth: true,
  borderColor: '#2563eb',
  textColor: '#ffffff',
  bgColor: '#2563eb',
  fontFamily: 'Inter, sans-serif',
  fontSize: 14,
  bold: true,
  italic: false,
  underline: false,
  height: 44,
  width: 160,
  borderWidth: 0,
  radius: { tl: 8, tr: 8, bl: 8, br: 8 },
  align: 'center',
  margin: { top: 16, right: 0, bottom: 0, left: 0 },
  ...overrides,
})

export const initialState = {
  activeTab: 'content', // 'content' or 'styling'
  previewPage: 0, // which page the preview shows (last page = Thank You)

  content: {
    pageCount: 1,
    questions: [createQuestion(0)],
    thankYou: {
      enabled: true,
      media: null, // { url, type: 'image' | 'lottie' }
      title: 'Thank you!',
      subtitle: 'We appreciate your feedback.',
      ctaText: 'Done',
      redirectType: 'close', // 'close' | 'url' | 'next'
      redirectUrl: '',
    },
  },

  styles: {
    appearance: {
      bgColor: '#ffffff',
      radius: { tl: 16, tr: 16, bl: 16, br: 16 },
      delay: 0,
      backdropColor: '#000000',
      backdropOpacity: 0.5,
    },
    title: textStyle(),
    subtitle: textStyle({ fontSize: 14, fontWeight: 400, color: '#6b7280' }),
    optionList: {
      layout: 'radio', // 'radio' | 'checkbox' | 'filled' | 'alternative'
      height: 44,
      bulletSpacing: 8,
      optionSpacing: 8,
      radius: 8,
    },
    selected: boxStyle({
      borderColor: '#2563eb',
      bgColor: '#eff6ff',
      textColor: '#1d4ed8',
      borderWidth: 2,
    }),
    unselected: boxStyle(),
    comment: boxStyle(),
    cta: buttonStyle(),
    cross: {
      enabled: true,
      style: 'classic', // we will add a few styles later
      customIcon: null,
      crossColor: '#374151',
      fillColor: '#f3f4f6',
      strokeColor: '#d1d5db',
      size: 28,
      margin: { top: 10, right: 10, bottom: 0, left: 0 },
    },
    thankYou: {
      title: textStyle({ align: 'center' }),
      subtitle: textStyle({ align: 'center', fontSize: 14, fontWeight: 400, color: '#6b7280' }),
      image: { width: 120, height: 120, margin: { top: 0, right: 0, bottom: 16, left: 0 } },
      button: buttonStyle(),
    },
  },
}