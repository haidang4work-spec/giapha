import { describe, expect, test } from 'bun:test'

import { fetchPrivateDetails } from '@/utils/privateDetails'
import { fakeSupabase } from '@/utils/testing/fakeSupabase'

describe('fetchPrivateDetails', () => {
  test('returns the stored row', async () => {
    const { client, calls } = fakeSupabase(() => ({
      data: { person_id: 'p1', phone_number: '0901' }
    }))
    expect(await fetchPrivateDetails(client, 'p1')).toEqual({
      person_id: 'p1',
      phone_number: '0901'
    })
    expect(calls[0].table).toBe('person_details_private')
    expect(calls[0].filters).toEqual([['eq', 'person_id', 'p1']])
  })

  test('no row is null, not an error', async () => {
    const { client } = fakeSupabase(() => ({ data: null }))
    expect(await fetchPrivateDetails(client, 'p1')).toBeNull()
  })

  test('a failed read throws instead of looking empty', async () => {
    const { client } = fakeSupabase(() => ({
      data: null,
      error: { message: 'network down' }
    }))
    await expect(fetchPrivateDetails(client, 'p1')).rejects.toMatchObject({
      message: 'network down'
    })
  })

  // The edit form merges these over the person and saves only while
  // `updated_at` still matches the person's row, so the details must not
  // bring their own timestamps.
  test('does not read the row\u2019s timestamps', async () => {
    const { client, calls } = fakeSupabase(() => ({ data: null }))
    await fetchPrivateDetails(client, 'p1')
    expect(calls[0].columns).toBe(
      'person_id, phone_number, occupation, current_residence'
    )
  })
})
