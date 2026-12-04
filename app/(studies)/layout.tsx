import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { GlobalNav } from './components/global-nav'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'WerkFlow — Entwürfe', template: '%s' },
  robots: { index: false, follow: false },
}

/** Internal design studies. proxy.ts hides them on the public domains. */
export default function StudiesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Zum Inhalt
      </a>
      {children}
      <GlobalNav />
    </>
  )
}
