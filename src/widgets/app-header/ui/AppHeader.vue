<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useUnitSystemStore, type UnitSystem } from '@entities/unit-system'

const { unitSystem } = storeToRefs(useUnitSystemStore())

const options: { value: UnitSystem; label: string }[] = [
  { value: 'decimal', label: 'KB · MB · GB' },
  { value: 'binary', label: 'KiB · MiB · GiB' },
]

const navItems = [
  { to: '/', label: 'Создание тома' },
  { to: '/test', label: 'Тест' },
] as const
</script>

<template>
  <header class="bb-header">
    <RouterLink to="/" class="bb-header__brand">
      <span class="bb-header__title">Volume Manager</span>
    </RouterLink>

    <nav class="bb-header__nav" aria-label="Основная навигация">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="bb-header__nav-link"
      >
        {{ item.label }}
      </RouterLink>
    </nav>

    <div class="bb-header__controls">
      <span class="bb-header__label">Система измерения</span>
      <div
        class="bb-segment"
        role="radiogroup"
        aria-label="Система измерения"
      >
        <label
          v-for="opt in options"
          :key="opt.value"
          class="bb-segment__item"
        >
          <input
            v-model="unitSystem"
            type="radio"
            name="unitSystem"
            :value="opt.value"
          />
          <span class="bb-segment__text">{{ opt.label }}</span>
        </label>
      </div>
    </div>
  </header>
</template>
