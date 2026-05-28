import { describe, expect, it } from 'vitest'
import { mapUnitOnSystemChange } from '@entities/unit-system'

describe('mapUnitOnSystemChange', () => {
  it('maps decimal units to binary and back by index', () => {
    expect(mapUnitOnSystemChange('KB', 'binary')).toBe('KiB')
    expect(mapUnitOnSystemChange('MB', 'binary')).toBe('MiB')
    expect(mapUnitOnSystemChange('GiB', 'decimal')).toBe('GB')
  })
})
