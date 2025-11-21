import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RecommendPage from './pages/RecommendPage'
import MessagePage from './pages/MessagePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/recomendar" element={<RecommendPage />} />
      <Route path="/mensagem" element={<MessagePage />} />
    </Routes>
  )
}

export default App

