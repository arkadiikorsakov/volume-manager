import type { SizeUnit, UnitSystem } from '../model/types'

const DECIMAL_MULTIPLIERS: Record<'KB' | 'MB' | 'GB', number> = {
  KB: 1_000,
  MB: 1_000 ** 2,
  GB: 1_000 ** 3,
}

const BINARY_MULTIPLIERS: Record<'KiB' | 'MiB' | 'GiB', number> = {
  KiB: 1024,
  MiB: 1024 ** 2,
  GiB: 1024 ** 3,
}

function getMultiplier(unit: SizeUnit, system: UnitSystem): number {
  if (system === 'decimal') {
    return DECIMAL_MULTIPLIERS[unit as keyof typeof DECIMAL_MULTIPLIERS]
  }
  return BINARY_MULTIPLIERS[unit as keyof typeof BINARY_MULTIPLIERS]
}

export function sizeToBytes(
  value: number,
  unit: SizeUnit,
  system: UnitSystem,
): number {
  return value * getMultiplier(unit, system)
}

export function getSizeValueError(value: number | null): string | null {
  if (value === null || Number.isNaN(value)) {
    return 'Укажите размер'
  }
  if (!Number.isFinite(value) || value <= 0) {
    return 'Размер должен быть больше 0'
  }
  return null
}
