import { describe, expect, it } from 'vitest'
import { getSizeValueError, sizeToBytes } from './sizeConversion'

describe('sizeConversion', () => {
  it('converts decimal units with power of 1000', () => {
    expect(sizeToBytes(1, 'KB', 'decimal')).toBe(1_000)
    expect(sizeToBytes(2, 'MB', 'decimal')).toBe(2_000_000)
    expect(sizeToBytes(3, 'GB', 'decimal')).toBe(3_000_000_000)
  })

  it('converts binary units with power of 1024', () => {
    expect(sizeToBytes(1, 'KiB', 'binary')).toBe(1024)
    expect(sizeToBytes(2, 'MiB', 'binary')).toBe(2 * 1024 ** 2)
    expect(sizeToBytes(3, 'GiB', 'binary')).toBe(3 * 1024 ** 3)
  })

  it('validates size value', () => {
    expect(getSizeValueError(null)).toBe('Укажите размер')
    expect(getSizeValueError(0)).toBe('Размер должен быть больше 0')
    expect(getSizeValueError(-1)).toBe('Размер должен быть больше 0')
    expect(getSizeValueError(10)).toBeNull()
  })
})
