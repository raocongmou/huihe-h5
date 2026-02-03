<template>
  <van-field
    v-model="fieldName"
    readonly
    v-bind="$attrs"
    @click="handleField"
  />
  <DatetimePicker 
    ref="datetimePickerRef" 
    @handleConfirm="handleConfirm" 
  />
</template>

<script>
  export default {
    name: 'FieldDate',
  }
</script>

<script setup>
  import { ref, watch } from 'vue'
  import { dateFormat } from '@/utils/format'

  const props = defineProps({
    modelValue: {
      type: String,
      default: '',
    },
    readonly: {
      type: Boolean,
      default: true,
    },
    valueFormat: {
      type: String,
      default: 'yyyy-MM-dd',
    }
  })

  const emits = defineEmits(['update:modelValue'])
  const fieldName = ref(props.model)
  const datetimePickerRef = ref(null)

  const handleField = () => {
    if(props.readonly) return
    datetimePickerRef.value.show()
  }

  const handleConfirm = (value) => {
    fieldName.value = value
    emits('update:modelValue', value)
    datetimePickerRef.value.hide()
  }

  // 默认显示转义值
  watch(() => props.modelValue, (val) => {
    fieldName.value = dateFormat(val, props.valueFormat)
    emits('update:modelValue', val)
  }, { immediate: true, deep: true })
</script>
