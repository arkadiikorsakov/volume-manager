export type UnitSystem = 'decimal' | 'binary'

export type DecimalUnit = 'KB' | 'MB' | 'GB'
export type BinaryUnit = 'KiB' | 'MiB' | 'GiB'
export type SizeUnit = DecimalUnit | BinaryUnit

export const DECIMAL_UNITS: readonly DecimalUnit[] = ['KB', 'MB', 'GB']
export const BINARY_UNITS: readonly BinaryUnit[] = ['KiB', 'MiB', 'GiB']
