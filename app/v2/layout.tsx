import type { ReactNode } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Horizon Spaces — V2',
}

export default function V2Layout({ children }: { children: ReactNode }) {
  return (
    <div className="[&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
      <style>{`
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
      `}</style>
      {children}
    </div>
  )
}
