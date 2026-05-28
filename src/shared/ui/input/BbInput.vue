<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string
    type?: 'text' | 'number'
    error?: boolean
    width?: 'full' | 'size'
    placeholder?: string
    autocomplete?: string
    min?: number
    step?: string
  }>(),
  {
    type: 'text',
    error: false,
    width: 'full',
    autocomplete: 'off',
  },
)

const model = defineModel<string | number | null>({ required: true })

function onInput(event: Event): void {
  const el = event.target as HTMLInputElement
  if (el.type === 'number') {
    model.value = el.value === '' ? null : Number(el.value)
    return
  }
  model.value = el.value
}

function displayValue(): string | number {
  if (model.value === null || model.value === undefined) return ''
  return model.value
}
</script>

<template>
  <input
    :id="id"
    class="bb-input"
    :class="{
      'bb-input--error': error,
      'bb-input--size': width === 'size',
    }"
    :type="type"
    :value="displayValue()"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :min="min"
    :step="step"
    @input="onInput"
  />
</template>

<style scoped>
.bb-input {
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

.bb-input:hover {
  border-color: #ccc;
}

.bb-input:focus {
  border-color: var(--bb-accent-muted);
  outline: none;
  box-shadow: 0 0 0 3px rgba(82, 224, 104, 0.25);
}

.bb-input--error {
  border-color: var(--bb-error);
}

.bb-input--error:focus {
  box-shadow: 0 0 0 3px rgba(207, 46, 46, 0.15);
}

.bb-input--size {
  flex: 1;
}
</style>
