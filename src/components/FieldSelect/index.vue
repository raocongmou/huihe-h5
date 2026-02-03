<template>
  <van-field
    v-model="setField"
    readonly
    v-bind="$attrs"
    @click="handleField"
  />
  <van-popup 
    v-model:show="showPopup" 
    position="bottom"
    :style="{ height: '50%', width: '100%' }"
    get-container="#app"
  >
    <van-picker
      :columns="columns"
      @confirm="handleConfirm"
      @cancel="showPopup = false"
      :value-key="valueKey"
      :columns-field-names="customFieldName"
    />
  </van-popup>
</template>

<script>
  export default {
    name: 'FieldSelect',
  }
</script>

<script setup>
  import { ref, watch, computed } from 'vue'
  import { nanoid } from 'nanoid'

  const props = defineProps({
    id: {
      type: String,
      default: nanoid()
    },
    modelValue: {
      type: String,
      default: '',
    },
    columns: {
      type: Array,
      default: () => [],
    },
    valueKey: {
      type: String,
      default: 'label',
    },
    fieldName: {
      type: String,
      default: '',
    },
    readonly: {
      type: Boolean,
      default: true,
    },
    customFieldName: {
      type: Object,
      default: () => {
        return {
          text: 'label',
          value: 'value',
        }
      }
    }
  })

  const emits = defineEmits(['update:modelValue', 'change'])
  const form = ref(props.modelValue)
  const realForm = ref({
    [props.fieldName]: null,
  })
  const showPopup = ref(false)

  const setField = computed(() => {
    return realForm.value[props.fieldName]
  })
  const handleField = () => {
    if(props.readonly) return
    showPopup.value = true
  }

  const handleConfirm = (item) => {
    form.value = item.value
    realForm.value[props.fieldName] = item.label
    emits('update:modelValue', item.value)
    // 类似input change事件
    if(item.value !== props.modelValue) {
      emits('change', item.value)
    }
    showPopup.value = false
  }

  // 默认显示转义值
  watch(() => props.modelValue, (val) => {
    if(val === null || val === '' || val === undefined) {
      form.value = null
      realForm.value[props.fieldName] = null
      emits('update:modelValue', form.value)
      return
    }
    for(let i = 0; i <= props.columns.length - 1; i++) {
      if(props.columns[i].value == val || props.columns[i].label == val) {
        form.value = props.columns[i].value
        realForm.value[props.fieldName] = props.columns[i].label
        emits('update:modelValue', form.value)
        return
      } 
      else {
        form.value = val
        realForm.value[props.fieldName] = val
        emits('update:modelValue', form.value)
      }
    }
  }, { immediate: true, deep: true })
</script>
