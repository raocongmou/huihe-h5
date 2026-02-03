<template>
  <div class="detail-bill-details">
    <van-collapse v-model="pdtItemsActiveIndex" accordion>
      <van-collapse-item
        v-for="item in formData.noteItems"
        :key="item.pkId"
        :title="setTitle(item)"
      >
        <van-form>
          <template v-for="billDetails in BillDetailsModel.billDetailsModelConfig" :key="billDetails.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[billDetails.prop]"
              readonly
              :label="billDetails.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[billDetails.prop]"
              readonly
              :label="billDetails.label"
              label-width="128"
              :formatter="billDetails.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { BillDetailsModel } from '../model'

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
    return item.docNo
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
  .detail-bill-details {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>