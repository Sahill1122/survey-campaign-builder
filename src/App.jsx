import { useState } from 'react'
import { SlidersHorizontal, Smartphone } from 'lucide-react'
import { SurveyProvider } from './context/SurveyContext'
import EditorPanel from './components/layout/EditorPanel'
import PreviewPanel from './components/layout/PreviewPanel'

const VIEWS = [
  { id: 'edit', label: 'Edit', Icon: SlidersHorizontal },
  { id: 'preview', label: 'Preview', Icon: Smartphone },
]

export default function App() {
  // Only matters on small screens. On laptops both panels are always visible.
  const [mobileView, setMobileView] = useState('edit')

  return (
    <SurveyProvider>
      <div className="min-h-screen bg-gray-100 pb-16 md:flex md:h-screen md:pb-0">
        {/* "hidden" keeps the panel mounted, so nothing resets when you switch */}
        <div className={`${mobileView === 'edit' ? 'block' : 'hidden'} md:block md:shrink-0`}>
          <EditorPanel />
        </div>

        <div className={`${mobileView === 'preview' ? 'block' : 'hidden'} md:block md:min-w-0 md:flex-1`}>
          <PreviewPanel />
        </div>

        {/* Bottom switch bar: phones only */}
        <nav className="fixed inset-x-0 bottom-0 z-50 flex border-t border-gray-200 bg-white md:hidden">
          {VIEWS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMobileView(id)}
              className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium ${
                mobileView === id ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
      </div>
    </SurveyProvider>
  )
}