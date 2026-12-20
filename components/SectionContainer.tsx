import { ReactNode } from 'react'

interface SectionContainerProps {
  children: ReactNode
}

export default function SectionContainer({ children }: SectionContainerProps) {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">{children}</section>
    </>
  )
}
