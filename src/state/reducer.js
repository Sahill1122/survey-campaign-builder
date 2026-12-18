import { createId, createQuestion } from './initialState'

// Helper: change one value deep inside an object WITHOUT mutating it.
// Example: setIn(styles, ['title', 'color'], 'red')
function setIn(obj, path, value) {
  if (path.length === 0) return value
  const [key, ...rest] = path
  return { ...obj, [key]: setIn(obj[key] ?? {}, rest, value) }
}

// Helper: run a function on one question only
function updateQuestion(state, questionId, fn) {
  return {
    ...state,
    content: {
      ...state.content,
      questions: state.content.questions.map((q) =>
        q.id === questionId ? fn(q) : q
      ),
    },
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'SET_TAB':
      return { ...state, activeTab: action.tab }

    case 'SET_PREVIEW_PAGE':
      return { ...state, previewPage: action.page }

    // Change number of survey pages -> adds or removes questions
    case 'SET_PAGE_COUNT': {
      const count = Math.min(10, Math.max(1, Number(action.count) || 1))
      const old = state.content.questions
      const questions = Array.from({ length: count }, (_, i) => old[i] ?? createQuestion(i))
      return {
        ...state,
        previewPage: Math.min(state.previewPage, count),
        content: { ...state.content, pageCount: count, questions },
      }
    }

    // Change title / subtitle / allowComments / submitText of one question
    case 'UPDATE_QUESTION':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        [action.field]: action.value,
      }))

    case 'ADD_OPTION':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        options: [
          ...q.options,
          { id: createId(), text: `Option ${q.options.length + 1}` },
        ],
      }))

    case 'UPDATE_OPTION':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        options: q.options.map((o) =>
          o.id === action.optionId ? { ...o, text: action.text } : o
        ),
      }))

    case 'DELETE_OPTION':
      return updateQuestion(state, action.questionId, (q) => {
        if (q.options.length <= 2) return q // minimum 2 options
        return {
          ...q,
          options: q.options.filter((o) => o.id !== action.optionId),
          logic: q.logic.filter((l) => l.optionId !== action.optionId),
        }
      })

    // Conditional logic: "if option X is picked, go to Y"
    case 'ADD_LOGIC':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        logic: [
          ...q.logic,
          { id: createId(), optionId: q.options[0].id, goTo: 'next' },
        ],
      }))

    case 'UPDATE_LOGIC':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        logic: q.logic.map((l) =>
          l.id === action.logicId ? { ...l, [action.field]: action.value } : l
        ),
      }))

    case 'DELETE_LOGIC':
      return updateQuestion(state, action.questionId, (q) => ({
        ...q,
        logic: q.logic.filter((l) => l.id !== action.logicId),
      }))

    // Thank You page content
    case 'UPDATE_THANKYOU':
      return {
        ...state,
        content: {
          ...state.content,
          thankYou: { ...state.content.thankYou, [action.field]: action.value },
        },
      }

    // ANY style change. Example:
    // dispatch({ type: 'SET_STYLE', path: ['title', 'color'], value: '#ff0000' })
    case 'SET_STYLE':
      return { ...state, styles: setIn(state.styles, action.path, action.value) }

    default:
      return state
  }
}