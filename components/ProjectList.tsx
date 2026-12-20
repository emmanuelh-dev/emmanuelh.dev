import { FiArrowUpRight } from 'react-icons/fi'
import projectsData from '@/data/projectsData'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'

const symbols = {
  billing: (
    <g>
      <path fill="#1d4ed8" d="M24 33S11 21 11 13a13 13 0 0 1 26 0c0 8-13 20-13 20" />
      <circle cx="24" cy="13" r="5.5" fill="white" />
    </g>
  ),
  menus: (
    <g>
      <path fill="#1d4ed8" d="M6 5 24 12V38L6 31Z" />
      <path fill="#6198ff" d="M42 5 24 12V38L42 31Z" />
      <path
        d="m10 13 10 4m-10 2 10 4m-10 2 6 2m12-9 10-4m-10 10 10-4"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
    </g>
  ),
  monitor: (
    <g>
      <path fill="#6198ff" d="M6 21 14 25V35L6 31ZM20 15 28 19V40L20 36ZM34 5 42 9V33L34 29Z" />
      <path fill="#1d4ed8" d="M14 25 20 22V32L14 35ZM28 19 34 16V37L28 40ZM42 9 48 6V30L42 33Z" />
      <path
        fill="#adcaff"
        d="M6 21 12 18 20 22 14 25ZM20 15 26 12 34 16 28 19ZM34 5 40 2 48 6 42 9Z"
      />
    </g>
  ),
}

export default function ProjectList({
  locale,
  standalone = false,
}: {
  locale: LocaleTypes
  standalone?: boolean
}) {
  const Title = standalone ? 'h2' : 'h3'
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
      {projectsData.map((project) => (
        <li key={project.href}>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-5 lg:py-6"
          >
            <svg viewBox="0 0 50 48" className="w-10 lg:w-12" aria-hidden>
              <path d="M1 32 24 20 47 32 24 44Z" fill="#d5e4ff" />
              <path d="M1 32 24 44 47 32V36L24 48 1 36Z" fill="#8cabed" />
              {symbols[project.id]}
            </svg>
            <div>
              <Title className="text-xl font-bold tracking-tight group-hover:text-blue-700 dark:group-hover:text-blue-400 lg:text-2xl">
                {project.title}
              </Title>
              <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                {project.stack}
              </p>
            </div>
            <FiArrowUpRight
              className="h-6 w-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              aria-hidden
            />
            <p className="col-span-full max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
              {project[locale]}
            </p>
          </a>
        </li>
      ))}
    </ul>
  )
}
