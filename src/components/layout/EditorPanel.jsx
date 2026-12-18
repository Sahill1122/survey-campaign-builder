import { useSurvey } from '../../context/SurveyContext'
import ContentTab from '../content/ContentTab'
import StylingTab from '../styling/StylingTab'

const TABS = [
  { id: 'content', label: 'Content' },
  { id: 'styling', label: 'Styling' },
]

export default function EditorPanel() {
  const { state, dispatch } = useSurvey()
  const { activeTab } = state

  return (
    <aside className="w-full md:w-[400px] lg:w-[480px] md:h-screen md:overflow-y-auto bg-white border-r border-gray-200">
      {/* Header */}
      <div className="px-6 pt-6">
        <h1 className="text-xl font-bold text-gray-900">Survey Campaign Builder</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-6 pt-4 border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab body */}
      <div className="p-6">
        {activeTab === 'content' && <ContentTab />}
        {activeTab === 'styling' && <StylingTab />}
      </div>
    </aside>
  )
}