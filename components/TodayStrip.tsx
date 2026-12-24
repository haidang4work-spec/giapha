import { ArrowRight, CalendarDays } from 'lucide-react'
import Link from 'next/link'

export interface TodayStripEvent {
  key: string
  href: string
  title: string
  when: string
}

interface Props {
  date: string
  lunar: string
  events: TodayStripEvent[]
  /** Shown when there is nothing coming up. */
  emptyText: string
  /** Events left out of `events`, already worded. */
  moreText?: string
  allText: string
}

/** One compact block: today's date and the next events. */
export default function TodayStrip({
  date,
  lunar,
  events,
  emptyText,
  moreText,
  allText
}: Props) {
  return (
    <section className='vui-card mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 p-4 text-sm'>
      <p className='flex items-center gap-2 font-medium text-ink'>
        <CalendarDays
          className='size-4 shrink-0 text-ink-muted'
          aria-hidden='true'
        />
        <span>
          {date} · {lunar}
        </span>
      </p>
      {events.length > 0 ? (
        <ul className='flex flex-wrap gap-2'>
          {events.map((e) => (
            <li key={e.key}>
              <Link
                href={e.href}
                className='block rounded-md bg-fill px-3 py-1.5 hover:bg-ink/10'>
                <span className='font-medium text-ink'>{e.title}</span>{' '}
                <span className='text-ink-muted'>· {e.when}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-ink-muted'>{emptyText}</p>
      )}
      {moreText && <p className='text-ink-muted'>{moreText}</p>}
      <Link
        href='/dashboard/events'
        className='ml-auto flex items-center gap-1 font-medium text-primary'>
        {allText}
        <ArrowRight className='size-4' aria-hidden='true' />
      </Link>
    </section>
  )
}
