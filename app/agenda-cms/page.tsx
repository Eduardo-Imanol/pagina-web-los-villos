import type { Metadata } from 'next'
import { AgendaAdmin } from '@/components/agenda-admin'

export const metadata: Metadata = {
  title: 'Agenda | Los Villos',
  robots: { index: false, follow: false },
}

export default function AgendaAdminPage() {
  return <AgendaAdmin />
}
