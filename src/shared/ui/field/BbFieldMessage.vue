<script setup lang="ts">
defineProps<{
  variant: 'error' | 'ok' | 'hint'
}>()
</script>

<template>
  <p
    class="bb-field-message"
    :class="`bb-field-message--${variant}`"
  >
    <slot />
  </p>
</template>

<style scoped>
.bb-field-message {
  margin: 0.4rem 0 0;
  font-size: 0.8125rem;
}

.bb-field-message--error {
  color: var(--bb-error);
}

.bb-field-message--ok {
  color: var(--bb-success);
}

.bb-field-message--hint {
  color: var(--bb-text-muted);
}
</style>
