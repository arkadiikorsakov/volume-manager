<script setup lang="ts">
import { VolumeForm } from '@features/create-volume'
import type { VolumePayload } from '@entities/volume'
import PayloadPreview from './PayloadPreview.vue'

defineProps<{
  submittedPayload: VolumePayload | null
}>()

const emit = defineEmits<{
  submit: [payload: VolumePayload]
}>()
</script>

<template>
  <VolumeForm @submit="emit('submit', $event)" />
  <PayloadPreview :payload="submittedPayload" />
</template>
