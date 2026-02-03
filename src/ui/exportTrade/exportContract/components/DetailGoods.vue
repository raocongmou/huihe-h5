<template>
  <div class="detail-goods">
    <van-collapse v-model="pdtItemsActiveIndex" accordion>
      <van-collapse-item
        v-for="item in formData.items"
        :key="item.pkid"
        :name="item.pdtnamec"
        :title="item.pdtnamec"
      >
        <van-form>
          <template v-for="goods in GoodsModel.goodsConfig" :key="goods.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[goods.prop]"
              readonly
              :label="goods.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else-if="goods.type === 'fixed'"
              v-model="item[goods.prop]"
              readonly
              :label="goods.label"
              label-width="128"
            >
              <template #input>
                <span v-if="item[goods.prop]">
                  {{ Number(item[goods.prop]).toFixed(2) }}
                </span>
                <span v-else>{{ item[goods.prop] }}</span>
              </template>
            </van-field>
            <van-field
              v-else
              v-model="item[goods.prop]"
              readonly
              :label="goods.label"
              label-width="128"
              :formatter="goods.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { GoodsModel } from '../model'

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
  .detail-goods {
    height: calc(100vh - 39.97px - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>
