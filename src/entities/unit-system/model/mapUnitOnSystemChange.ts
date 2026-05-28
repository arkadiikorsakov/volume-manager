import {
  BINARY_UNITS,
  DECIMAL_UNITS,
  type SizeUnit,
  type UnitSystem,
} from './types'

export function mapUnitOnSystemChange(
  current: SizeUnit,
  newSystem: UnitSystem,
): SizeUnit {
  const decimalIndex = DECIMAL_UNITS.indexOf(current as (typeof DECIMAL_UNITS)[number])
  if (decimalIndex >= 0) {
    return newSystem === 'decimal' ? DECIMAL_UNITS[decimalIndex]! : BINARY_UNITS[decimalIndex]!
  }
  const binaryIndex = BINARY_UNITS.indexOf(current as (typeof BINARY_UNITS)[number])
  if (binaryIndex >= 0) {
    return newSystem === 'decimal' ? DECIMAL_UNITS[binaryIndex]! : BINARY_UNITS[binaryIndex]!
  }
  return newSystem === 'decimal' ? 'GB' : 'GiB'
}
