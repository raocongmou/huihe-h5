<template>
  <div class="detail-transport-info">
    <van-form label-width="120">
      <van-field
        input-align="left"
        v-model="formData.invoice1Items[0].freightNo"
        readonly
        name="运输委托单号"
        label="运输委托单号"
      />
      <van-field
        v-model="formData.invoice1Items[0].transtool"
        input-align="left"
        name="运输方式(报关用)"
        label="运输方式(报关用)"
        readonly
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoice1Items[0].freightfee"
        name="运费支付方式"
        label="运费支付方式"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].blnum"
        name="提单张数"
        label="提单张数"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].shippfee"
        name="预计运费"
        label="预计运费"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].preincidental"
        name="预计运杂费(CNY)"
        label="预计运杂费(CNY)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].isotherfee"
        name="其他费用(CNY)"
        label="其他费用(CNY)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].outvesselName"
        name="船名"
        label="船名"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].shippline"
        name="运输公司"
        label="运输公司"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoice1Items[0].shipper"
        name="装运人"
        autosize
        type="textarea"
        label="装运人"
        rows="1"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoice1Items[0].consignee"
        name="B/L AWB"
        label="B/L AWB"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].notifyparty"
        name="通知人"
        autosize
        type="textarea"
        label="通知人"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].goodsto"
        name="境外收货人"
        label="境外收货人"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.latshipDate"
        name="截止船运期"
        label="截止船运期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.transhipment"
        name="转运"
        label="转运"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.partialshipment"
        name="分批"
        label="分批"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.ship_via"
        name="运输方式"
        label="运输方式"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.portdesignation"
        name="到达港"
        label="到达港"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.deliverplace"
        name="目的地"
        label="目的地"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.portshiping"
        name="装运港"
        label="装运港"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.exptport"
        name="出口口岸"
        label="出口口岸"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.pdtresource"
        name="境内货源地"
        label="境内货源地"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.transshipport"
        name="包装种类"
        label="包装种类"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.shipmark"
        name="唛头信息"
        label="唛头信息"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-transport-info {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px);
    overflow-y: scroll;
  }
</style>