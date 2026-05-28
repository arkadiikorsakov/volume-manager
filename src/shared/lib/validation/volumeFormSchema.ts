import * as yup from 'yup'
import { getSizeValueError } from '@entities/unit-system'
import type { SizeUnit } from '@entities/unit-system'
import type { VolumeType } from '@entities/volume'
import { getNameFormatError } from '@shared/lib/nameValidation'

export type VolumeFormValues = {
  name: string
  type: VolumeType
  sizeValue: number | null
  sizeUnit: SizeUnit
}

export const volumeFormSchema: yup.ObjectSchema<VolumeFormValues> = yup.object({
  name: yup
    .string()
    .defined()
    .test('name-format', function validateName(value) {
      const error = getNameFormatError(value ?? '')
      if (error) {
        return this.createError({ message: error })
      }
      return true
    }),
  type: yup
    .string()
    .oneOf(['block', 'file'] as const)
    .required() as yup.Schema<VolumeType>,
  sizeValue: yup
    .number()
    .nullable()
    .defined()
    .test('size-value', function validateSize(value) {
      const error = getSizeValueError(value ?? null)
      if (error) {
        return this.createError({ message: error })
      }
      return true
    }),
  sizeUnit: yup.string().defined() as yup.Schema<SizeUnit>,
})
