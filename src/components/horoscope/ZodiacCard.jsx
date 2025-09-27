import { chineseZodiacImages } from '../../utils/zodiacImages'

export default function ZodiacCard({ result }) {
  // result = { name, key, label, desc }
  if (!result) {
    return (
      <div className="card card-gradient h-100 d-flex align-items-center justify-content-center text-light">
        <div className="p-4 text-center">
           Tu signo es........ 
        </div>
      </div>
    )
  }

  const img = chineseZodiacImages[result.key]

  return (
    <div className="card card-gradient shadow-lg text-white">
      <div className="card-body">
        <h5 className="card-title text-center mb-3">
          Tu signo es: <strong>{result.label}</strong>
        </h5>

        <div className="d-flex align-items-center gap-3 my-3">
          {img && (
            <img
              src={img}
              alt={result.label}
              className="avatar-round"
            />
          )}
          <p className="mb-0 flex-grow-1">
            {result.desc}
          </p>
        </div>

        <hr className="border-light" />
        <p className="mb-0 text-center">
          <strong>{result.name}</strong>, tu signo representa: <em>{result.label}</em>.
        </p>
      </div>
    </div>
  )
}
