import { describe, expect, it } from 'bun:test'

import {
  buildRestorePayload,
  validateImportPayload
} from '@/utils/backupPayload'

import data from '../data/gia-pha-ho-dao-phuc.json'

describe('dữ liệu gia phả họ Đào Phúc', () => {
  it('nhập được vào ứng dụng', () => {
    expect(validateImportPayload(data, (key) => key)).toBeNull()
    expect(() =>
      buildRestorePayload(data as Parameters<typeof buildRestorePayload>[0])
    ).not.toThrow()
  })

  it('đủ 11 đời, mỗi người trong họ (trừ cụ thủy tổ) có đúng một cha', () => {
    const family = data.persons.filter((p) => !p.is_in_law)
    const children = data.relationships
      .filter((r) => r.type === 'biological_child')
      .map((r) => r.person_b)
    expect(new Set(children).size).toBe(children.length)
    expect(children.length).toBe(family.length - 1)
    expect(Math.max(...family.map((p) => p.generation))).toBe(11)
  })
})
