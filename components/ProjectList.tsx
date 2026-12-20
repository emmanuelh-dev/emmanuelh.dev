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
    <ul className="mt-6 space-y-12">
      {projectsData.map((project) => (
        <li key={project.href}>
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="group block">
            <Title className="flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-tight group-hover:text-primary-500 dark:group-hover:text-primary-400">
              {project.title}
              <FiArrowUpRight
                className="h-4 w-4 text-primary-500 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 dark:text-primary-400"
                aria-hidden
              />
            </Title>
            <p className="mt-2 max-w-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {project[locale]}
            </p>
            <p className="mt-3 font-mono text-[13px] text-slate-600 dark:text-slate-400">
              {project.stack}
            </p>
          </a>
        </li>
      ))}
    </ul>
  )
}
