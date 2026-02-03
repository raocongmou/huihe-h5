<template>
  <div class="detail-main">
    <van-form label-width="130px" readonly>
      <template
        v-for="formConfig in MainModel.formConfigs"
        :key="formConfig.prop"
      >
        <van-cell 
          v-if="formConfig.type === 'select'"
          :title="formConfig.label" 
          :value="setValue(formData[formConfig.prop], formConfig.options)" 
        />
        <van-field
          v-else
          v-model="formData[formConfig.prop]"
          :label="formConfig.label"
          :readonly="true"
          :formatter="formConfig.formatter"
        />
      </template>
    </van-form> 
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { MainModel } from '../model'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)

  const setValue = (value, options) => {
    if (!value) return ''
    return options.find((item) => item.value === value)?.label
  }

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-main {
    height: calc(100vh - 54.39px - 46px);
    overflow-y: scroll;
  }
</style>
