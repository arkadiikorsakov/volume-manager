<script setup lang="ts">
import { ref } from 'vue'
import { VolumeWorkspace } from '@widgets/volume-workspace'
import type { VolumePayload } from '@entities/volume'

const submittedPayload = ref<VolumePayload | null>(null)

function onSubmit(payload: VolumePayload): void {
  submittedPayload.value = payload
}
</script>

<template>
  <main class="bb-app__main">
    <VolumeWorkspace
      :submitted-payload="submittedPayload"
      @submit="onSubmit"
    />
  </main>
</template>
