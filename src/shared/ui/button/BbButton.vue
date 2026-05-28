<script setup lang="ts">
withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    variant?: 'primary' | 'link'
  }>(),
  {
    type: 'button',
    disabled: false,
    variant: 'primary',
  },
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="variant === 'link' ? 'bb-button bb-button--link' : 'bb-button'"
  >
    <slot />
  </button>
</template>

<style scoped>
.bb-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.5rem;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--bb-text);
  background: var(--bb-accent);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition:
    background 0.15s,
    transform 0.1s;
}

.bb-button:hover:not(:disabled) {
  background: var(--bb-accent-hover);
}

.bb-button:active:not(:disabled) {
  transform: scale(0.98);
}

.bb-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.bb-button:focus-visible {
  outline: 2px solid var(--bb-accent-muted);
  outline-offset: 2px;
}

.bb-button--link {
  margin-left: 0.35rem;
  padding: 0;
  font-size: inherit;
  font-weight: 500;
  color: var(--bb-accent-muted);
  background: none;
  border-radius: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.bb-button--link:hover:not(:disabled) {
  color: var(--bb-text);
  background: none;
  transform: none;
}

.bb-button--link:active:not(:disabled) {
  transform: none;
}
</style>
