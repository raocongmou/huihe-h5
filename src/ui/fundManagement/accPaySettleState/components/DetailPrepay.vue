<template>
  <div class="detail-prepay-items-list">
    <van-collapse v-model="active" accordion>
      <van-collapse-item
        v-for="item in formData.prepayHxList"
        :key="item.pkId"
        :title="item.hxType + ' ' + item.docNo"
      >
        <van-form>
          <template v-for="prepay in PrepayModel.prepayConfig" :key="prepay.prop">
            <van-field
              v-if="item.type === 'textarea'"
              v-model="item[prepay.prop]"
              readonly
              :label="prepay.label"
              label-width="128"
              autosize
              rows="1"
              type="textarea"
            />
            <van-field
              v-else
              v-model="item[prepay.prop]"
              readonly
              :label="prepay.label" 
              label-width="128"
              :formatter="prepay.formatter"
            />
          </template>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { PrepayModel } from '../model'
  import { ref, watch } from 'vue'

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
  .detail-prepay-items-list {
    height: calc(100vh - 46px - 54.39px);
    overflow-y: scroll;
  }
</style>
