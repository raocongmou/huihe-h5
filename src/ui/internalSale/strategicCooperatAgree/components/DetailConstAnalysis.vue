<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-const-analysis']">
    <van-collapse
      accordion
      v-model="contactInfoActiveIndex"
      @change="collapseChange"
    >
      <van-collapse-item title="金额明细">
        <van-form>
          <van-field
            label-width="100"
            v-for="item in amounts"
            :label="item.label"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            :required="item?.required"
            v-model="formData[item.fieldName]"
          />
        </van-form>
      </van-collapse-item>
      <SalesFee v-model="formData" :readonly="readonly" />
      <FinancialFee v-model="formData" :readonly="readonly" />
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { amounts } from './mainTable'
  import SalesFee from './SalesFee.vue'
  import FinancialFee from './FinancialFee.vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const contactInfoActiveIndex = ref(1)
  const isKey = ref(false)
  const formData = ref({ ...props.modelValue })
  const collapseChange = (name) => {
    isKey.value = !isKey.value
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-const-analysis {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow: scroll;
  }
  .actives {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 40px;
    height: calc(100% - 54.39px - 51.98px - 46px - 40px);
    overflow: scroll;
  }
</style>
