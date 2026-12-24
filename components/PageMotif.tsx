import { Motif, type MotifName } from '@/components/ui/motif'

/**
 * The screen's one motif, fixed behind all content. The parent needs
 * `relative isolate` so the motif sits above its background.
 */
export default function PageMotif({
  name = 'trong-dong'
}: {
  name?: MotifName
}) {
  return (
    <Motif
      name={name}
      className='pointer-events-none fixed inset-0 -z-10 text-primary print:hidden'
    />
  )
}
