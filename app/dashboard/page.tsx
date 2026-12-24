import {
  BarChart2,
  BookOpen,
  GitMerge,
  Image as ImageIcon,
  Info,
  Network,
  ScrollText,
  type LucideIcon
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import FamilyBanner from '@/components/FamilyBanner'
import TodayStrip from '@/components/TodayStrip'
import { getServerTranslations } from '@/lib/i18n/server'
import { getTodayLunar, vnToday } from '@/utils/dateHelpers'
import { eventTitle } from '@/utils/eventCardLabels'
import {
  computeEvents,
  eventHref,
  filterVisibleEvents,
  formatLunarDateLabel
} from '@/utils/eventHelpers'
import { EVENT_PERSON_COLUMNS, EVENT_PERSON_FILTER } from '@/utils/eventPersons'
import { fetchAllRowsOrThrow } from '@/utils/supabase/fetchAll'
import { getSupabase } from '@/utils/supabase/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerTranslations()

  return { title: t('dashboard') }
}

export default async function DashboardLaunchpad() {
  const [{ t }, supabase] = await Promise.all([
    getServerTranslations(),
    getSupabase()
  ])

  /* ── Fetch events data ────────────────────────────────────────── */
  const [{ data: persons }, { data: customEvents }] = await Promise.all([
    fetchAllRowsOrThrow((from, to) =>
      supabase
        .from('persons')
        .select(EVENT_PERSON_COLUMNS)
        .or(EVENT_PERSON_FILTER)
        .order('id')
        .range(from, to)
    ),
    fetchAllRowsOrThrow((from, to) =>
      supabase
        .from('custom_events')
        // '*' includes recurrence once the database has the column.
        .select('*')
        .order('id')
        .range(from, to)
    )
  ])

  const allEvents = computeEvents(persons ?? [], customEvents ?? [], vnToday())
  const upcomingEvents = filterVisibleEvents(allEvents).filter(
    (e) => e.daysUntil >= 0 && e.daysUntil <= 30
  )

  const lunar = getTodayLunar(t)

  /* ── Feature lists ────────────────────────────────────────────── */
  const publicFeatures: Feature[] = [
    {
      title: t('familyTree'),
      description: t('familyTreeDescription'),
      icon: Network,
      href: '/dashboard/members'
    },
    {
      title: t('familyIntroTitle'),
      description: t('familyIntroDescriptionShort'),
      icon: ScrollText,
      href: '/dashboard/family'
    },
    {
      title: t('lineageBookTitle'),
      description: t('lineageBookDescriptionShort'),
      icon: BookOpen,
      href: '/dashboard/lineage/book'
    },
    {
      title: t('kinship'),
      description: t('kinshipDescription'),
      icon: GitMerge,
      href: '/dashboard/kinship'
    },
    {
      title: t('statsPageTitle'),
      description: t('statisticsDescription'),
      icon: BarChart2,
      href: '/dashboard/stats'
    },
    {
      title: t('galleryTitle'),
      description: t('galleryDescriptionShort'),
      icon: ImageIcon,
      href: '/dashboard/gallery'
    },
    {
      title: t('about'),
      description: t('aboutDescriptionShort'),
      icon: Info,
      href: '/about'
    }
  ]

  return (
    <main className='mx-auto flex w-full max-w-7xl flex-1 flex-col p-4 sm:p-8'>
      <FamilyBanner />

      {/* ── Feature Grid ──────────────────────────────────── */}
      <div className={FEATURE_GRID}>
        {publicFeatures.map((feat, i) => (
          <FeatureCard key={feat.href} feature={feat} order={i + 1} />
        ))}
      </div>

      <TodayStrip
        date={lunar.solarStr}
        lunar={`${t('dashboardTodayLunar')} ${lunar.lunarDayStr}, ${t('lunarYear', { year: lunar.lunarYear })}`}
        events={upcomingEvents.slice(0, 3).map((evt) => ({
          key: `${evt.type}-${evt.personId}-${evt.nextOccurrence.getTime()}`,
          href: eventHref(evt),
          title: eventTitle(evt, t),
          when: `${
            evt.daysUntil === 0
              ? t('today')
              : evt.daysUntil === 1
                ? t('tomorrow')
                : t('daysFromNow', { count: evt.daysUntil })
          } · ${formatLunarDateLabel(evt, t)}`
        }))}
        emptyText={t('noUpcomingEvents')}
        moreText={
          upcomingEvents.length > 3
            ? t('moreEvents', { count: upcomingEvents.length - 3 })
            : undefined
        }
        allText={t('viewYearEvents')}
      />
    </main>
  )
}

interface Feature {
  title: string
  description: string
  icon: LucideIcon
  href: string
}

const FEATURE_GRID = 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'

// One colour (primary) for every feature: the title and the icon tell them
// apart, not a colour each.
function FeatureCard({
  feature,
  order
}: {
  feature: Feature
  /** Place in the entrance sequence. */
  order: number
}) {
  const Icon = feature.icon
  return (
    <Link
      href={feature.href}
      style={{ '--enter-order': order } as CSSProperties}
      className='enter group vui-card flex items-center gap-4 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-line-strong active:translate-y-0'>
      <span className='flex size-11 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary transition-transform duration-200 group-hover:scale-110'>
        <Icon className='size-5' aria-hidden='true' />
      </span>
      <span className='min-w-0'>
        <span className='block text-sm font-semibold text-ink transition-colors group-hover:text-primary'>
          {feature.title}
        </span>
        <span className='mt-0.5 line-clamp-2 block text-sm text-ink-muted'>
          {feature.description}
        </span>
      </span>
    </Link>
  )
}
