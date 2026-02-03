<template>
  <van-popup 
    v-model:show="showDatetimePicker" 
    position="bottom"
    style="width: 100%; height: 50%;"
  >
    <van-datetime-picker
      v-model="currentDate"
      type="date"
      title="选择年月日"
      @confirm="handleConfirm"
      :min-date="minDate"
    />
  </van-popup>
</template>

<script>
  export default {
    name: 'DatetimePicker'
  }
</script>

<script setup>
  import { ref, watch } from 'vue'
  import { dateFormat } from '../../utils/format';

  const props = defineProps({
    modelValue: {
      type: String,
      default: '',
    },
  })

  const emits = defineEmits(['update:modelValue', 'handleConfirm'])

  const showDatetimePicker = ref(false)
  const currentDate = ref(props.modelValue)
  const minDate = ref(new Date('2020-01-01'))
  const counter = ref(0)

  const handleConfirm = (val) => {
    emits('handleConfirm', dateFormat(val))
    hide()
  }

  const show = () => {
    showDatetimePicker.value = true
  }

  const hide = () => {
    showDatetimePicker.value = false
  }

  watch(() => currentDate.value, (newVal) => {
    if(counter.value > 1) {
      emits('update:modelValue',  dateFormat(newVal))
    }
    counter.value++
  }, {
    immediate: true,
    deep: true,
  })

  defineExpose({ show, hide })

</script>