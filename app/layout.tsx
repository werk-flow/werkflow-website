import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './site.css'

export const metadata: Metadata = {
  title: {
    default: 'WerkFlow',
    template: '%s · WerkFlow',
  },
  description:
    'WerkFlow ist eine Software für Betriebe aus Sanitär, Heizung und Klima. Sie ist noch in Entwicklung.',
}

/**
 * The root layout stays bare on purpose: the public holding pages carry no visual
 * identity. The design studies add their own stylesheet and switcher in
 * app/(studies)/layout.tsx.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
