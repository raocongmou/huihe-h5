<template>
  <template v-for="item of [0, 1, 2, 3, 4, 5, 6, 7]" :key="item">
    <van-collapse-item v-if="showFinancialFee(item)" :title="setTitle(item)">
      <van-form>
        <van-field
          label-width="100"
          label="费用名称"
          placeholder="请输入费用名称"
          readonly
          v-model="formData.objectItems[item].objName"
        />
        <van-field
          label-width="100"
          label="金额"
          placeholder="请输入金额"
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          v-model="formData.objectItems[item].objValue"
        />
        <van-field
          label-width="100"
          label="年息(%)"
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          v-model="formData.objectItems[item].objChar"
        />
      </van-form>
    </van-collapse-item>
  </template>
</template>

<script setup>
  import { ref, watch, computed } from 'vue'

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
  const emits = defineEmits(['update:modelValue'])
  let formData = ref({ ...props.modelValue })
  const setTitle = (item) => {
    return `${item + 1}· 财务费用-费用名称-金额-年息(%)`
  }
  const showFinancialFee = computed(() => (item) => {
    return formData.value.objectItems[item]['objField'] === 'finf'
  })
  watch(
    () => props.modelValue,
    () => {
      emits('update:modelValue', formData.value)
    },
    { deep: true, immediate: true }
  )
</script>
