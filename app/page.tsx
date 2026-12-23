import { LosVillosSite } from '@/components/los-villos-site'

const HOJA_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRADdrYMn6tyqchpDTkixyQ-xjoDUgIJiJk7Cslu3IL5Zydf3fL_PwdnLMKwvmfraAZAZFcowsX36FY/pub?gid=0&single=true&output=csv'

function parseCsvRow(line: string) {
  const values: string[] = []
  let value = ''
  let quoted = false
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index]
    if (char === '"' && line[index + 1] === '"' && quoted) {
      value += '"'
      index += 1
    } else if (char === '"') {
      quoted = !quoted
    } else if (char === ',' && !quoted) {
      values.push(value.trim())
      value = ''
    } else {
      value += char
    }
  }
  values.push(value.trim())
  return values
}

async function getAgenda() {
  try {
    const response = await fetch(HOJA_URL, { cache: 'no-store' })
    if (!response.ok) throw new Error('No se pudo leer la hoja publicada')
    const csv = await response.text()
    const events = csv.split(/\r?\n/).slice(1).filter((line) => line.trim()).map((line) => {
      const [date, time, place, event, status] = parseCsvRow(line)
      const normalizedStatus = status?.trim().toLocaleLowerCase('es-MX')
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time || '') || !place || !event) return null
      if (normalizedStatus !== 'disponible' && normalizedStatus !== 'ocupado') return null
      return { date, time, place, event, status: normalizedStatus === 'disponible' ? 'available' as const : 'occupied' as const }
    }).filter((event): event is NonNullable<typeof event> => event !== null)
    return { events, isExample: false, loadError: false }
  } catch {
    return { events: [], isExample: false, loadError: true }
  }
}

export const dynamic = 'force-dynamic'

export default async function Page() {
  const agenda = await getAgenda()
  return <LosVillosSite agenda={agenda} />
}
