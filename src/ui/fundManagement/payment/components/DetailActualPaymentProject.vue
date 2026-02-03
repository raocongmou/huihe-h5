<template>
  <div class="detail-actual-payment-project">
    <van-collapse v-model="active" accordion>
      <van-collapse-item
        v-for="item in formData.sapItems"
        :key="item.paymentMid"
        :title="item.payItem + ' ' + item.kjPz"
      >
        <van-form>
          <template v-for="actualPaymentProject in ActualPaymentProjectModel.actualPaymentProjectConfig" :key="actualPaymentProject.prop">
            <van-field
              v-if="actualPaymentProject.type === 'textarea'"
              v-model="item[actualPaymentProject.prop]" 
              readonly
              :label="actualPaymentProject.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <FieldSelect
              v-else-if="actualPaymentProject.type === 'select'"
              v-model="item[actualPaymentProject.prop]"
              :fieldName="actualPaymentProject.prop"
              label-width="115"
              :label="actualPaymentProject.label"
              :columns="actualPaymentProject.columns"
              :columns-field-names="actualPaymentProject.customFieldName"
            />
            <van-field
              v-else
              v-model="item[actualPaymentProject.prop]"
              readonly
              :label="actualPaymentProject.label" 
              label-width="128"
              :formatter="actualPaymentProject.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { ActualPaymentProjectModel } from '../model'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })
  const active = ref(0)
  const emit = defineEmits(['update:modelValue'])

  const formData = ref({ ...props.modelValue })

  watch(
    () => formData.value,
    (newVal) => {
      emit('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-actual-payment-project {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>