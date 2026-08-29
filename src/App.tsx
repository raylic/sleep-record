import { HashRouter, Routes, Route } from 'react-router'
import { TrackerPage } from './pages/TrackerPage'
import { CalendarPage } from './pages/CalendarPage'
import { HistoryPage } from './pages/HistoryPage'
import { seedMock } from './utils/mock'

// Seed mock data on first load
seedMock()

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<TrackerPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </HashRouter>
  )
}
