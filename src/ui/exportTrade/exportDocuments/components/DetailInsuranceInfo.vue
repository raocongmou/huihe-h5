<template>
  <div class="detail-insurance-info">
    <van-form label-width="120">
      <van-field
        input-align="left"
        v-model="formData.invoice1Items[0].insurcoName"
        readonly
        name="保险公司"
        label="保险公司"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        v-model="formData.invoice1Items[0].assured"
        input-align="left"
        name="被保险人"
        label="被保险人"
        autosize
        type="textarea"
        rows="1"
        readonly
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoice1Items[0].claimaddr"
        name="赔付地点"
        label="赔付地点"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].insurplus"
        name="保险加成(%)"
        label="保险加成(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].insuramount"
        name="投保金额"
        label="投保金额"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].estiminsurfee"
        name="预计保费"
        label="预计保费"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].applicant"
        name="投保联系人"
        label="投保联系人"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].apptel"
        name="联系电话"
        label="联系电话"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].formarefNo"
        name="Form A编号"
        label="Form A编号"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoice1Items[0].expcountry"
        name="贸易国/地区"
        label="贸易国/地区"
      />
      <van-field
        readonly
        type="textarea"
        input-align="left"
        rows="1"
        autosize
        v-model="formData.invoice1Items[0].goodsfrom"
        name="产地证发货人"
        label="产地证发货人"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].goodsto"
        name="FROM CO"
        label="FROM CO"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoice1Items[0].transmeens"
        name="产地证运输航线"
        label="产地证运输航线"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.titleName"
        name="发票抬头人"
        label="发票抬头人"
        autosize
        type="textarea"
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.creditNo"
        name="信用证号"
        label="信用证号"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.issueDate"
        name="开证日期"
        label="开证日期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.bank"
        name="开证银行"
        label="开证银行"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.expDate"
        name="有效期"
        label="有效期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.negobank"
        name="议付银行"
        label="议付银行"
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
  .detail-insurance-info {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px);
    overflow-y: scroll;
  }
</style>