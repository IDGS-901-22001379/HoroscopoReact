import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Result from '../pages/Result'
import About from '../pages/About'
import App from '../App'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<Home />} />
        <Route path="result" element={<Result />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  )
}
