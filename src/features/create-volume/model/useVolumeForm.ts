import { toTypedSchema } from '@vee-validate/yup'
import { storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useField, useForm } from 'vee-validate'
import { volumeApi, type VolumePayload, type VolumeType } from '@entities/volume'
import {
  getSizeValueError,
  sizeToBytes,
  type SizeUnit,
} from '@entities/unit-system'
import {
  mapUnitOnSystemChange,
  useUnitSystemStore,
} from '@entities/unit-system'
import { getNameFormatError } from '@shared/lib/nameValidation'
import { volumeFormSchema } from '@shared/lib/validation'

export function useVolumeForm(onSubmit: (payload: VolumePayload) => void) {
  const { unitSystem, units } = storeToRefs(useUnitSystemStore())

  const { handleSubmit, submitCount } = useForm({
    validationSchema: toTypedSchema(volumeFormSchema),
    initialValues: {
      name: '',
      type: 'block' as VolumeType,
      sizeValue: null as number | null,
      sizeUnit: 'GB' as SizeUnit,
    },
    validateOnMount: false,
  })

  const fieldOptions = {
    validateOnValueUpdate: false,
    validateOnMount: false,
  }

  const { value: name, errorMessage: nameSchemaError, handleBlur: blurName, meta: nameMeta } =
    useField<string>('name', undefined, fieldOptions)
  const { value: type } = useField<VolumeType>('type', undefined, fieldOptions)
  const {
    value: sizeValue,
    errorMessage: sizeSchemaError,
    handleBlur: blurSize,
    meta: sizeMeta,
  } = useField<number | null>('sizeValue', undefined, fieldOptions)
  const { value: sizeUnit } = useField<SizeUnit>('sizeUnit', undefined, fieldOptions)

  const nameCheckLoading = ref(false)
  const nameCheckError = ref<string | null>(null)
  const nameIsUnique = ref<boolean | null>(null)
  let nameCheckVersion = 0
  let nameDebounceTimer: ReturnType<typeof setTimeout> | null = null

  const showFieldErrors = (touched: boolean) =>
    touched || submitCount.value > 0

  const nameFormatError = computed(() =>
    showFieldErrors(nameMeta.touched) ? (nameSchemaError.value ?? null) : null,
  )

  const sizeValueError = computed(() =>
    showFieldErrors(sizeMeta.touched) ? (sizeSchemaError.value ?? null) : null,
  )

  const nameUniqueError = computed(() => {
    if (!showFieldErrors(nameMeta.touched) || nameFormatError.value) return null
    if (nameCheckLoading.value) return null
    if (nameCheckError.value) return null
    if (nameIsUnique.value === false) return 'Имя уже занято'
    return null
  })

  const nameTouched = computed(() => showFieldErrors(nameMeta.touched))

  const canSubmit = computed(() => {
    if (getNameFormatError(name.value)) return false
    if (getSizeValueError(sizeValue.value)) return false
    if (nameCheckLoading.value) return false
    if (nameCheckError.value) return false
    return nameIsUnique.value === true;

  })

  async function runNameCheck(value: string): Promise<void> {
    const version = ++nameCheckVersion
    nameCheckLoading.value = true
    nameCheckError.value = null
    nameIsUnique.value = null

    try {
      const result = await volumeApi.checkName(value)
      if (version !== nameCheckVersion) return
      nameIsUnique.value = result.unique
    } catch {
      if (version !== nameCheckVersion) return
      nameCheckError.value = 'Ошибка проверки имени. Попробуйте снова.'
      nameIsUnique.value = null
    } finally {
      if (version === nameCheckVersion) {
        nameCheckLoading.value = false
      }
    }
  }

  function scheduleNameCheck(): void {
    if (nameDebounceTimer) clearTimeout(nameDebounceTimer)
    nameCheckError.value = null
    nameIsUnique.value = null

    const value = name.value.trim()
    if (!value || getNameFormatError(value)) {
      nameCheckLoading.value = false
      return
    }

    nameDebounceTimer = setTimeout(() => {
      void runNameCheck(value)
    }, 450)
  }

  function retryNameCheck(): void {
    const value = name.value.trim()
    if (!value || getNameFormatError(value)) return
    void runNameCheck(value)
  }

  watch(name, () => {
    if (nameMeta.touched) scheduleNameCheck()
  })

  watch(unitSystem, (system) => {
    sizeUnit.value = mapUnitOnSystemChange(sizeUnit.value, system)
  })

  function onNameBlur(): void {
    blurName()
    scheduleNameCheck()
  }

  function onSizeBlur(): void {
    blurSize()
  }

  const submit = handleSubmit((values) => {
    if (!canSubmit.value) return

    const payload: VolumePayload = {
      name: values.name.trim(),
      type: values.type,
      sizeBytes: sizeToBytes(values.sizeValue!, values.sizeUnit, unitSystem.value),
    }

    onSubmit(payload)
  })

  return {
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
  }
}
