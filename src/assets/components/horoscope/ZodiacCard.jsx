import { chineseZodiacImages } from '../../utils/zodiacImages'

export default function ZodiacCard({ result }) {
  if (!result) {
    return (
      <div className="card card-gradient h-100">
        <div className="card-body d-flex flex-column justify-content-center align-items-center text-center p-5">
          <h5 className="mb-2">Tu signo</h5>
          <p className="mb-0 opacity-75">Completa el formulario para ver tu signo y su significado.</p>
        </div>
      </div>
    )
  }

  const img = chineseZodiacImages[result.key]
  const name = result.name?.trim() || 'Persona'

  return (
    <div className="card card-gradient h-100">
      <div className="card-body p-4">
        <h5 className="card-title section-title mb-3">
          Tu signo es: <strong>{result.label}</strong>
        </h5>

        <div className="d-flex align-items-center gap-3 mb-3">
          {img && (
            <img src={img} alt={result.label} className="avatar-round" />
          )}
          <div className="small">
            {/* Mensaje personalizado */}
            <p className="mb-2">
              <strong>{name}</strong>, eres <strong>{result.label}</strong>.
            </p>
            {/* Descripción del signo (desde el JSON) */}
            <p className="mb-0">{result.desc}</p>
          </div>
        </div>

        {/* Área de notas como en tu boceto */}
        <div className="mt-3 small opacity-90">
          <div className="mb-1">Notas:</div>
          <div style={{borderBottom:'1px solid rgba(255,255,255,.5)', height: 18, marginBottom:6}} />
          <div style={{borderBottom:'1px solid rgba(255,255,255,.5)', height: 18, marginBottom:6}} />
          <div style={{borderBottom:'1px solid rgba(255,255,255,.5)', height: 18}} />
        </div>
      </div>
    </div>
  )
}
