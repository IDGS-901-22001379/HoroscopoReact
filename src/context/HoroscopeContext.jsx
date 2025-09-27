import { createContext, useContext, useState } from 'react'

const HoroscopeContext = createContext(null)
export function HoroscopeProvider({ children }) {
  const [birthDate, setBirthDate] = useState(null)
  const [sign, setSign] = useState(null)
  return (
    <HoroscopeContext.Provider value={{ birthDate, setBirthDate, sign, setSign }}>
      {children}
    </HoroscopeContext.Provider>
  )
}
export const useHoroscopeContext = () => useContext(HoroscopeContext)
