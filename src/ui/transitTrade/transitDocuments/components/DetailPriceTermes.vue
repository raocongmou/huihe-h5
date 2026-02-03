<template>
  <div class="detail-price-termes">
    <van-form label-width="120">
      <van-field
        input-align="left"
        v-model="formData.dlvterm"
        readonly
        name="价格条款"
        label="价格条款"
      />
      <van-field
        v-model="formData.dlvport"
        input-align="left"
        name="价格口岸"
        label="价格口岸"
        readonly
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.payterm"
        name="付款方式"
        label="付款方式"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.creditday"
        name="信用证天数"
        label="信用证天数"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.workday"
        name="账期天数"
        label="账期天数"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.expectdays"
        name="付款期限"
        label="付款期限"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commodity"
        name="付款说明"
        label="付款说明"
      />
      <van-field
        input-align="left"
        readonly
        v-model="getCmmsnsign1"
        label="佣金类型1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision1"
        label="比率1(%)"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.commamount1"
        label="金额1"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.cmmsman1"
        label="佣金描述1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="getCmmsnsign2"
        label="佣金类型2"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision2"
        label="比率2(%)"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.commamount2"
        label="金额2"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.cmmsman2"
        label="佣金描述2"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.discountrate"
        label="折扣比率(%)"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.discount1"
        label="折扣金额"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.disccomm"
        name="折扣描述"
        label="折扣描述"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch, computed } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)

  
  const getCmmsnsign1 = computed(() => {
    return formData.value.cmmsnsign1 === 'N' ? '暗佣' : '明佣'
  })
  const getCmmsnsign2 = computed(() => {
    return formData.value.cmmsnsign2 === 'N' ? '暗佣' : '明佣'
  })

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-price-termes {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px);
    overflow-y: scroll;
  }
</style>