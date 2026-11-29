import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './routes/Landing'
import NumerologyExperience from './routes/NumerologyExperience'
import TarotExperience from './routes/TarotExperience'
import './styles.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/tarot" element={<TarotExperience />} />
      <Route path="/numerology" element={<NumerologyExperience />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
