import { createContext, useContext, useReducer } from 'react'
import { reducer } from '../state/reducer'
import { initialState } from '../state/initialState'

const SurveyContext = createContext(null)

// Wraps the app and gives every component access to state + dispatch
export function SurveyProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <SurveyContext.Provider value={{ state, dispatch }}>
      {children}
    </SurveyContext.Provider>
  )
}

// Custom hook: any component calls useSurvey() to get { state, dispatch }
export function useSurvey() {
  const context = useContext(SurveyContext)
  if (!context) throw new Error('useSurvey must be used inside SurveyProvider')
  return context
}