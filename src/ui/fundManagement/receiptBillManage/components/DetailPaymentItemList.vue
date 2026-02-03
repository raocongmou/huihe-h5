<template>
  <div class="detail-payment-item-list">
    <van-collapse v-model="pdtItemsActiveIndex" accordion>
      <van-collapse-item
        v-for="item in formData.items"
        :key="item.recMid"
        :title="setTitle(item)"
      >
        <van-form>
          <template v-for="paymentItemList in PaymentItemListModel.paymentItemListConfig" :key="paymentItemList.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[paymentItemList.prop]"
              readonly
              :label="paymentItemList.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[paymentItemList.prop]"
              readonly
              :label="paymentItemList.label"
              label-width="128"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { PaymentItemListModel } from '../model'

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

  const setTitle = (item) => {
    return item.itemType + '-' + item.impNoticNo
  }

  watch(
    () => formData.value,
    (newVal) => {
      emit('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-payment-item-list {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>