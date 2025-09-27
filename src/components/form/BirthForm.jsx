import { useState } from 'react'

export default function BirthForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('') // yyyy-mm-dd

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !date) return
    onSubmit?.({ name: name.trim(), date })
  }

  return (
    <div
      className="card shadow-sm"
      style={{
        background: 'linear-gradient(135deg, #38bdf8, #a3e635)', // azul cielo → verde limón
        border: 'none',
        borderRadius: '16px',
        color: 'white',
      }}
    >
      <div className="card-body">
        <h5 className="card-title section-title mb-3 text-white">Datos</h5>

        <form onSubmit={handleSubmit} className="vstack gap-3">
          <div>
            <label className="form-label text-white" htmlFor="name">
              ¿Cuál es tu nombre?
            </label>
            <input
              id="name"
              type="text"
              className="form-control"
              placeholder="Escribe tu nombre..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="given-name"
            />
          </div>

          <div>
            <label className="form-label text-white" htmlFor="birth">
              Fecha de nacimiento
            </label>
            <input
              id="birth"
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn fw-bold"
            style={{
              background: 'linear-gradient(135deg, #22c55e, #fde047)', // verde → amarillo
              color: '#0a0a0a',
              border: 'none',
            }}
          >
            Calcular
          </button>
        </form>
      </div>
    </div>
  )
}
