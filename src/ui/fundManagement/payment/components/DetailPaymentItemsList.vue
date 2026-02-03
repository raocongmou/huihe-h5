<template>
  <div class="detail-payment-items-list">
    <van-collapse v-model="active" accordion>
      <van-collapse-item
        v-for="item in formData.items"
        :key="item.paymentMid"
        :title="item.invoicNo.trim()"
      >
        <van-form>
          <template v-for="pamentItemsList in PamentItemsListModel.pamentItemsListConfig" :key="pamentItemsList.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[pamentItemsList.prop]"
              readonly
              :label="pamentItemsList.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[pamentItemsList.prop]"
              readonly
              :label="pamentItemsList.label" 
              label-width="128"
              :formatter="pamentItemsList.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { PamentItemsListModel } from '../model'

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
  .detail-payment-items-list {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>