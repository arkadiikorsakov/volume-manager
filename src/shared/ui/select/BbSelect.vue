<script setup lang="ts">
import type { BbSelectOption } from './types'

withDefaults(
  defineProps<{
    id?: string
    error?: boolean
    width?: 'full' | 'unit'
    options: BbSelectOption[]
  }>(),
  {
    error: false,
    width: 'full',
  },
)

const model = defineModel<string>({ required: true })
</script>

<template>
  <select
    :id="id"
    v-model="model"
    class="bb-select"
    :class="{
      'bb-select--error': error,
      'bb-select--unit': width === 'unit',
    }"
  >
    <option
      v-for="opt in options"
      :key="opt.value"
      :value="opt.value"
    >
      {{ opt.label ?? opt.value }}
    </option>
  </select>
</template>

<style scoped>
.bb-select {
  width: 100%;
  padding: 0.6rem 0.75rem;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--bb-text);
  background: var(--bb-surface);
  border: 1px solid var(--bb-border);
  border-radius: var(--bb-radius-sm);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.bb-select:hover {
  border-color: #ccc;
}

.bb-select:focus {
  border-color: var(--bb-accent-muted);
  outline: none;
  box-shadow: 0 0 0 3px rgba(82, 224, 104, 0.25);
}

.bb-select--error {
  border-color: var(--bb-error);
}

.bb-select--error:focus {
  box-shadow: 0 0 0 3px rgba(207, 46, 46, 0.15);
}

.bb-select--unit {
  width: 5.75rem;
  flex-shrink: 0;
}
</style>
