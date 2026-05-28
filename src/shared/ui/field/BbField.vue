<script setup lang="ts">
defineProps<{
  label: string
  labelFor?: string
}>()
</script>

<template>
  <div class="bb-field">
    <label
      v-if="labelFor"
      class="bb-field__label"
      :for="labelFor"
    >{{ label }}</label>
    <span
      v-else
      class="bb-field__label"
    >{{ label }}</span>

    <slot />

    <div
      v-if="$slots.messages"
      class="bb-field__messages"
    >
      <slot name="messages" />
    </div>
  </div>
</template>

<style scoped>
.bb-field {
  margin-bottom: 1.125rem;
}

.bb-field__label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--bb-text);
}

.bb-field__messages :deep(.bb-field-message:not(:first-child)) {
  margin-top: 0;
}
</style>
