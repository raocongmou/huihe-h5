<template>
  <div class="detail-sale">
    <van-form @submit="onSubmit">
      <van-field
        v-model="formData.pdtNo1"
        readonly
        label-width="120"
        name="商品编码"
        label="商品编码"
      />
      <van-field
        v-model="formData.pdtNameC"
        readonly
        label-width="120"
        name="品名(中文)"
        label="品名(中文)"
      />
      <van-field
        v-model="formData.pdtNameE"
        readonly
        label-width="120"
        name="品名(英文)"
        label="品名(英文)"
      />
      <van-field
        v-model="formData.unitStdPrice"
        readonly
        label-width="120"
        name="国外销售价"
        label="国外销售价(USD)"
      />
      <van-field
        v-model="formData.unitCostM"
        readonly
        label-width="120"
        name="国内销售价(RMB)"
        label="国内销售价(RMB)"
      />
      <van-field
        v-model="formData.unitStdCost"
        readonly
        label-width="120"
        name="国内采购价(RMB)"
        label="国内采购价(RMB)"
      />
      <van-field
        v-model="formData.atr"
        readonly
        label-width="120"
        name="增值税税率(%)"
        label="增值税税率(%)"
      />
      <van-field
        v-model="formData.dtra"
        readonly
        label-width="120"
        name="增值税退税率(%)"
        label="增值税退税率(%)"
      />
      <van-field
        v-model="formData.trc"
        readonly
        label-width="120"
        name="消费税税率(%)"
        label="消费税税率(%)"
      />
      <van-field
        v-model="formData.dtrc"
        readonly
        label-width="120"
        name="消费税退税率(%)"
        label="消费税退税率(%)"
      />
      <van-field
        v-model="formData.trcst"
        readonly
        label-width="120"
        name="关税税率(%)"
        label="关税税率(%)"
      />
      <van-field
        v-model="formData.othertaxrate"
        readonly
        label-width="120"
        name="其它税率(%)"
        label="其它税率(%)"
      />
      <van-field
        v-model="formData.uom"
        readonly
        label-width="120"
        name="销售单位"
        label="销售单位"
      />
      <van-field
        v-model="formData.sapunit"
        readonly
        label-width="120"
        name="SAP计量单位"
        label="SAP计量单位"
      />
      <van-field
        v-model="formData.sapunitRate"
        readonly
        label-width="120"
        name="SAP转换比"
        label="SAP转换比"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({})
    }
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, {
    immediate: true,
    deep: true,
  })
</script>

<style lang="less" scoped>
  .detail-sale {
    width: 100%;
    position: absolute;
    bottom: 0;
    height: calc(100% - 46px - 54.39px);
    overflow: auto;
  }
</style>