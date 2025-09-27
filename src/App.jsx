import { Link, Outlet } from 'react-router-dom'
import './index.css'

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <nav className="app__nav">
          <Link to="/">Inicio</Link>
          <Link to="/result">Resultado</Link>
          <Link to="/about">Acerca</Link>
        </nav>
      </header>

      <main className="app__main">
        <Outlet />
      </main>

      
    </div>
  )
}
