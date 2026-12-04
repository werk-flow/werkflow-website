import type { Metadata } from 'next'
import Design from '@/opus/designs/two'
import { designTitle } from '@/app/(studies)/designs'

export const metadata: Metadata = { title: designTitle('opus', 'two') }

export default function Page() {
  return <Design />
}
