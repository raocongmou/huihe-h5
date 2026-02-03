<template>
  <div class="detail-invoice-discrepancy">
    <van-collapse v-model="pdtItemsActiveIndex" accordion>
      <van-collapse-item
        v-for="item in formData.decMachSItems"
        :key="item.pkId"
        :title="item.itemName"
      >
        <van-form>
          <template v-for="invoice in InvoiceModel.invoiceConfig" :key="invoice.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[invoice.prop]"
              readonly
              :label="invoice.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[invoice.prop]"
              readonly
              :label="invoice.label" 
              label-width="128"
              :formatter="invoice.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { InvoiceModel } from '../model'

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
  const pdtItemsActiveIndex = ref(0)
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
  .detail-invoice-discrepancy {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>