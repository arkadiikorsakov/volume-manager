<script setup lang="ts">
import type { VolumePayload } from '@entities/volume'

defineProps<{
  payload: VolumePayload | null
}>()
</script>

<template>
  <aside class="bb-card">
    <h2 class="bb-card__title">
      Payload для бэкенда
    </h2>
    <p
      v-if="!payload"
      class="bb-preview__placeholder"
    >
      Нажмите «Сохранить», чтобы увидеть итоговый объект.
    </p>
    <pre
      v-else
      class="bb-preview__json"
    >{{ JSON.stringify(payload, null, 2) }}</pre>
  </aside>
</template>
