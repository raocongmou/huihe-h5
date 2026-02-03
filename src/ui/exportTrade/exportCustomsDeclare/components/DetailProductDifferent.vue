<template>
  <div class="detail-product-different">
    <van-collapse v-model="pdtItemsActiveIndex" accordion>
      <van-collapse-item
        v-for="item in formData.decMachMItems"
        :key="item.pkId"
        :title="item.g_Name"
      >
        <van-form>
          <template v-for="product in ProductModel.productConfig" :key="product.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[product.prop]"
              readonly
              :label="product.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[product.prop]"
              readonly
              :label="product.label" 
              label-width="128"
              :formatter="product.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { ProductModel } from '../model'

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
  .detail-product-different {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>