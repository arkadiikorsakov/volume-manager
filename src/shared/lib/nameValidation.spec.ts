import { describe, expect, it } from 'vitest'
import { getNameFormatError, isNameFormatValid } from './nameValidation'

describe('nameValidation', () => {
  it('accepts latin letters, digits and hyphen', () => {
    expect(isNameFormatValid('my-volume-01')).toBe(true)
    expect(getNameFormatError('my-volume-01')).toBeNull()
  })

  it('rejects empty name', () => {
    expect(getNameFormatError('')).toBe('Имя обязательно')
    expect(getNameFormatError('   ')).toBe('Имя обязательно')
  })

  it('rejects invalid characters', () => {
    expect(isNameFormatValid('том')).toBe(false)
    expect(isNameFormatValid('my_volume')).toBe(false)
    expect(isNameFormatValid('name with space')).toBe(false)
    expect(getNameFormatError('том')).toBe('Только латиница, цифры и дефис')
  })
})
