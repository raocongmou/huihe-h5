<template>
  <div class="detail-document-submis-info">
    <van-collapse v-model="active" accordion>
      <van-collapse-item
        v-for="item in formData.docUpdateInfoItems"
        :key="item.pkId"
        :title="item.g_Name"
      >
        <van-form label-width="130px" readonly>
          <template
            v-for="formConfig in ModificationRecordModel.formConfigs"
            :key="formConfig.prop"
          >
            <van-field
              v-if="formConfig.type !== 'select'"
              v-model="item[formConfig.prop]"
              :label="formConfig.label"
              :readonly="true"
              :formatter="formConfig.formatter"
            />
            <FieldSelect
              v-else
              v-model="item[formConfig.prop]"
              :fieldName="formConfig.prop"
              label-width="105"
              :label="formConfig.label"
              :columns="formConfig.columns"
              :columns-field-names="formConfig.customFieldName"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { ModificationRecordModel } from '../model'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const active = ref(0)

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-document-submission-info {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>
