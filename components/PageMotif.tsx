import { Lotus } from '@/components/ui/lotus'
import { Motif, type MotifName } from '@/components/ui/motif'

export interface PageMotifProps {
  name?: MotifName
  /** A lotus bleeding off the bottom right corner. */
  lotus?: boolean
}

/**
 * The screen's background decoration, fixed behind all content. The parent
 * needs `relative isolate` so it sits above the parent's background.
 */
export default function PageMotif({
  name = 'trong-dong',
  lotus = false
}: PageMotifProps) {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden'>
      <Motif name={name} className='absolute inset-0 text-primary' />
      {lotus && (
        <Lotus className='absolute right-0 bottom-0 w-[80vw] max-w-none translate-x-[30%] translate-y-[20%] opacity-60 sm:w-[520px]' />
      )}
    </div>
  )
}
