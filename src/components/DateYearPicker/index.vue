<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    style="width: 100%; height: 50%"
  >
    <van-picker
      show-toolbar
      title="选择年份"
      :default-index="defaultIndex"
      :columns="columns"
      @cancel="showPopup = false"
      @confirm="confirmDate"
    />
  </van-popup>
</template>

<script>
  export default {
    name: 'DateYearPicker',
  }
</script>

<script setup>
  import { ref, watch } from 'vue'
  import moment from 'moment'

  const props = defineProps({
    modelValue: {
      type: String,
      default: '',
    },
  })

  const currentDate = ref(props.modelValue)
  const showPopup = ref(false)
  const columns = ref(
    [...new Array(151).keys()].map((k) => {
      return `${moment('2050').year() - k}年`
    })
  )
  const defaultIndex = ref(0)
  const emits = defineEmits(['confirm', 'update:modelValue'])

  const confirmDate = (value) => {
    showPopup.value = false
    emits('confirm', value)
  }

  const show = () => {
    const currentIndex = columns.value.findIndex((item) => {
      return item === (currentDate.value || `${moment().year()}年`)
    })
    defaultIndex.value = currentIndex > -1 ? currentIndex : 0
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  watch(
    () => currentDate.value,
    (val) => {
      emits('update:modelValue', val)
    },
    {
      immediate: true,
      deep: true,
    }
  )

  defineExpose({ show, hide })
</script>
