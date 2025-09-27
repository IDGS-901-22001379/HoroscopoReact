import { CHINESE_ZODIAC_ORDER } from './constants'

// normaliza el módulo para negativos
const mod = (n, m) => ((n % m) + m) % m

// Devuelve la "key" (coincide con el nombre del archivo de imagen)
export function getChineseZodiacKeyFromYear(year) {
  if (!Number.isInteger(year)) return null
  const idx = mod(year - 2020, 12) // 2020 = 'rata' (idx 0)
  return CHINESE_ZODIAC_ORDER[idx]
}

// Extra: a partir de una fecha (Date/string ISO) saca el año y calcula
export function getChineseZodiacKeyFromDate(value) {
  const date = value instanceof Date ? value : new Date(value)
  if (!(date instanceof Date) || isNaN(date)) return null
  return getChineseZodiacKeyFromYear(date.getFullYear())
}
 // luego implementamos
