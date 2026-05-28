import { describe, expect, it } from 'vitest'
import { volumeFormSchema } from './volumeFormSchema'

describe('volumeFormSchema', () => {
  it('rejects empty name', async () => {
    await expect(
      volumeFormSchema.validateAt('name', {
        name: '',
        type: 'block',
        sizeValue: 100,
        sizeUnit: 'GB',
      }),
    ).rejects.toThrow('Имя обязательно')
  })

  it('rejects invalid size', async () => {
    await expect(
      volumeFormSchema.validateAt('sizeValue', {
        name: 'valid-name',
        type: 'block',
        sizeValue: 0,
        sizeUnit: 'GB',
      }),
    ).rejects.toThrow('Размер должен быть больше 0')
  })

  it('accepts valid values', async () => {
    const result = await volumeFormSchema.validate({
      name: 'my-volume-01',
      type: 'file',
      sizeValue: 100,
      sizeUnit: 'GiB',
    })

    expect(result).toEqual({
      name: 'my-volume-01',
      type: 'file',
      sizeValue: 100,
      sizeUnit: 'GiB',
    })
  })
})
