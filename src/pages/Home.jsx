import { useState, useMemo } from 'react'
import BirthForm from '../components/form/BirthForm'
import ZodiacCard from '../components/horoscope/ZodiacCard'
import { getChineseZodiacKeyFromDate } from '../utils/zodiac'
import zdata from '../data/chinese-zodiac.json'

export default function Home() {
  const [payload, setPayload] = useState(null)

  const result = useMemo(() => {
    if (!payload) return null
    const key = getChineseZodiacKeyFromDate(payload.date)
    if (!key) return null
    const info = zdata.find((z) => z.key === key)
    return {
      name: payload.name,
      key,
      label: info?.name ?? key,
      desc: info?.desc ?? ''
    }
  }, [payload])

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Horóscopo React</h1>

      {/* Mobile: apila; Desktop: 2 columnas */}
      <div className="stack-md">
        <div>
          <BirthForm onSubmit={setPayload} />
        </div>
        <div>
          <ZodiacCard result={result} />
        </div>
      </div>
    </div>
  )
}
