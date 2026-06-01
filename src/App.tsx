import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { UxFormatTabs } from './components/comparison/UxFormatTabs'
import { FormatA } from './variants/format-a/FormatA'
import { FormatB } from './variants/format-b/FormatB'
import { FormatC } from './variants/format-c/FormatC'
import { FormatD } from './variants/format-d/FormatD'
import { FormatE } from './variants/format-e/FormatE'

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen flex-col overflow-hidden">
        <UxFormatTabs />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <Routes>
            <Route path="/" element={<Navigate to="/format-a" replace />} />
            <Route path="/format-a" element={<FormatA />} />
            <Route path="/format-b" element={<FormatB />} />
            <Route path="/format-c" element={<FormatC />} />
            <Route path="/format-d" element={<FormatD />} />
            <Route path="/format-e" element={<FormatE />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
