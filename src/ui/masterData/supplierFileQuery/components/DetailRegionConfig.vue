<template>
  <div class="detail-region-config">
    <van-collapse
      v-model="activeName"
      accordion
      >
      <van-collapse-item
        v-for="item in formData.userItems"
        :key="item.pkid"
        :title="item.username"
        >
        <van-form>
          <FieldSelect 
            v-model="item.history"
            fieldName="history"
            label-width="60"
            label="启用状态"
            :columns="historyList"
          />
          <van-field
            label-width="105"
            v-model="item.shearid"
            readonly
            label="区域代码"
          />
          <van-field
            label-width="105"
            v-model="item.username"
            readonly
            label="业务员"
          />
          <van-field
            label-width="105"
            v-model="item.unitname1"
            readonly
            label="销售地区"
          />
          <van-field
            label-width="105"
            v-model="item.unitname2"
            readonly
            label="销售组织"
          />

          <van-field
            label-width="105"
            v-model="item.unitname3"
            readonly
            label="大区"
          />
          <van-field
            label-width="105"
            v-model="item.unitname4"
            readonly
            label="省区"
          />
          <van-field
            label-width="105"
            v-model="item.shid"
            readonly
            label="送达方代码"
          />
          <van-field
            label-width="105"
            v-model="item.shaddr"
            readonly
            label="送达方"
          />
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const activeName = ref(0)
  const historyList = [
    { label: '启用', value: 0 },
    { label: '作废', value: 1 },
  ]

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, { deep: true, immediate: true })

</script>

<style lang="less" scoped>
  .detail-region-config {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow-y: scroll;
  }
</style>