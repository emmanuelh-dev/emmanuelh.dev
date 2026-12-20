import { FiArrowUpRight } from 'react-icons/fi'
import projectsData from '@/data/projectsData'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'

export default function ProjectList({
  locale,
  standalone = false,
}: {
  locale: LocaleTypes
  standalone?: boolean
}) {
  const Title = standalone ? 'h2' : 'h3'
  return (
    <ul>
      {projectsData.map((project) => (
        <li
          key={project.href}
          className="border-b border-stone-300 last:border-0 dark:border-stone-700"
        >
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block py-5"
          >
            <Title className="flex items-center justify-between gap-4 font-[family-name:var(--font-display)] text-[1.7rem] font-extrabold leading-tight tracking-[-0.045em] group-hover:text-[#b73616] dark:group-hover:text-orange-300">
              {project.title}
              <FiArrowUpRight
                className="h-6 w-6 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                aria-hidden
              />
            </Title>
            <p className="mt-1.5 max-w-lg leading-snug text-stone-700 dark:text-stone-300">
              {project[locale]}
            </p>
            <p className="mt-2.5 font-mono text-xs font-semibold text-[#9b351e] dark:text-orange-300">
              {project.stack}
            </p>
          </a>
        </li>
      ))}
    </ul>
  )
}
