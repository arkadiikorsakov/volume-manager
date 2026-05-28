import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  BINARY_UNITS,
  DECIMAL_UNITS,
  type SizeUnit,
  type UnitSystem,
} from './types'

export const useUnitSystemStore = defineStore('unitSystem', () => {
  const unitSystem = ref<UnitSystem>('decimal')

  const units = computed<readonly SizeUnit[]>(() =>
    unitSystem.value === 'decimal' ? DECIMAL_UNITS : BINARY_UNITS,
  )

  const defaultUnit = computed<SizeUnit>(() => units.value[0])

  return { unitSystem, units, defaultUnit }
})
