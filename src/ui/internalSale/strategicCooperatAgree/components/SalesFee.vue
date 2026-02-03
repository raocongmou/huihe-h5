<template>
  <template v-for="item of [0, 1, 2, 3, 4, 5, 6, 7]" :key="item">
    <van-collapse-item v-if="showSalesFee(item)" :title="setTitle(item)">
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
          :readonly="readonly"
          :right-icon="readonly ? '' : 'edit'"
          v-model="formData.objectItems[item].objValue"
        />
      </van-form>
    </van-collapse-item>
  </template>
</template>

<script setup>
  import { computed, ref, watch } from 'vue'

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
  const formData = ref({ ...props.modelValue })
  const setTitle = (item) => {
    return `${item + 1}· 销售费用-费用名称-金额`
  }
  const showSalesFee = computed(() => (item) => {
    console.log('formData', formData.value.objectItems, item)
    return formData.value.objectItems[item]['objField'] == 'otherfee'
  })
  watch(
    () => props.modelValue,
    () => {
      emits('update:modelValue', formData.value)
    },
    { deep: true, immediate: true }
  )
</script>
