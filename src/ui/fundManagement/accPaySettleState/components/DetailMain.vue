<template>
  <div class="detail-main">
    <van-form label-width="130px" readonly>
      <template
        v-for="formConfig in MainModel.formConfigs"
        :key="formConfig.prop"
      >
        <FieldSelect
          v-if="formConfig.type === 'select'"
          v-model="formData[formConfig.prop]"
          :fieldName="formConfig.prop"
          label-width="100"
          :label="formConfig.label"
          :columns="formConfig.columns"
          :customFieldName="formConfig.customFieldName"
        />
        <van-field
          v-else
          v-model="formData[formConfig.prop]"
          :label="formConfig.label"
          :readonly="true"
          :formatter="formConfig.formatter"
          :labelWidth="formConfig.labelWidth || 100"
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
  const formData = ref(JSON.parse(JSON.stringify(props.modelValue)))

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
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>
