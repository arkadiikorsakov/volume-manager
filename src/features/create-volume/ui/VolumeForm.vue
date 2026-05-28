<script setup lang="ts">
import type { VolumePayload } from '@entities/volume'
import {
  BbButton,
  BbField,
  BbFieldMessage,
  BbFieldRow,
  BbInput,
  BbSelect,
  type BbSelectOption,
} from '@shared/ui'

const volumeTypeOptions: BbSelectOption[] = [
  { value: 'block', label: 'block' },
  { value: 'file', label: 'file' },
]
import { useVolumeForm } from '../model/useVolumeForm'

const emit = defineEmits<{
  submit: [payload: VolumePayload]
}>()

const {
  unitSystem,
  units,
  name,
  type,
  sizeValue,
  sizeUnit,
  nameTouched,
  nameFormatError,
  nameCheckLoading,
  nameCheckError,
  nameUniqueError,
  nameIsUnique,
  sizeValueError,
  canSubmit,
  onNameBlur,
  onSizeBlur,
  retryNameCheck,
  submit,
} = useVolumeForm((payload) => emit('submit', payload))
</script>

<template>
  <form
    class="bb-card"
    @submit.prevent="submit"
  >
    <h2 class="bb-card__title">
      Параметры Volume
    </h2>

    <BbField
      label="Имя"
      label-for="volume-name"
    >
      <BbInput
        id="volume-name"
        v-model="name"
        :error="!!(nameFormatError || nameUniqueError)"
        placeholder="my-volume-01"
        @blur="onNameBlur"
      />
      <template #messages>
        <BbFieldMessage
          v-if="nameFormatError"
          variant="error"
        >
          {{ nameFormatError }}
        </BbFieldMessage>
        <BbFieldMessage
          v-else-if="nameCheckLoading"
          variant="hint"
        >
          Проверка имени…
        </BbFieldMessage>
        <BbFieldMessage
          v-else-if="nameCheckError"
          variant="error"
        >
          {{ nameCheckError }}
          <BbButton
            variant="link"
            @click="retryNameCheck"
          >
            Повторить
          </BbButton>
        </BbFieldMessage>
        <BbFieldMessage
          v-else-if="nameUniqueError"
          variant="error"
        >
          {{ nameUniqueError }}
        </BbFieldMessage>
        <BbFieldMessage
          v-else-if="nameIsUnique === true && nameTouched"
          variant="ok"
        >
          Имя свободно
        </BbFieldMessage>
      </template>
    </BbField>

    <BbField
      label="Тип"
      label-for="volume-type"
    >
      <BbSelect
        id="volume-type"
        v-model="type"
        :options="volumeTypeOptions"
      />
    </BbField>

    <BbField label="Размер">
      <BbFieldRow>
        <BbInput
          v-model="sizeValue"
          type="number"
          width="size"
          :error="!!sizeValueError"
          :min="0"
          step="any"
          placeholder="100"
          @blur="onSizeBlur"
        />
        <BbSelect
          v-model="sizeUnit"
          width="unit"
          :options="units.map((unit) => ({ value: unit, label: unit }))"
        />
      </BbFieldRow>
      <template #messages>
        <BbFieldMessage
          v-if="sizeValueError"
          variant="error"
        >
          {{ sizeValueError }}
        </BbFieldMessage>
        <BbFieldMessage variant="hint">
          {{
            unitSystem === 'decimal'
              ? 'Десятичная: ×1000'
              : 'Двоичная: ×1024'
          }}
        </BbFieldMessage>
      </template>
    </BbField>

    <BbButton
      type="submit"
      :disabled="!canSubmit"
    >
      Сохранить
    </BbButton>
  </form>
</template>
