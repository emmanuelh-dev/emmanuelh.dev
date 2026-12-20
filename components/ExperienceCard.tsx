import type { Experience } from '@/data/experience'
import { FiArrowUpRight } from 'react-icons/fi'

export default function ExperienceCard({
  title,
  description,
  job,
  link,
  date,
  skills,
  isLast,
}: Experience & { isLast?: boolean }) {
  return (
    <section className={isLast ? 'py-7' : 'border-b border-slate-300 py-7 dark:border-slate-700'}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-500 dark:hover:text-primary-400"
          >
            {title} <FiArrowUpRight aria-hidden className="inline h-5 w-5" />
          </a>
        </h2>
        <span className="font-mono text-sm text-primary-500 dark:text-primary-400">{date}</span>
      </div>
      <p className="mt-1 font-semibold">{job}</p>
      {description && (
        <ul className="my-4 list-disc space-y-1 pl-5 text-slate-700 marker:text-primary-500 dark:text-slate-300 dark:marker:text-primary-400">
          {description.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <p className="font-mono text-sm font-semibold text-primary-500 dark:text-primary-400">
        {skills.join(' · ')}
      </p>
    </section>
  )
}
