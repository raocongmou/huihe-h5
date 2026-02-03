<template>
  <div class="detail-base-info">
    <van-form>
      <van-field
        ref="vProposalRefNoRef"
        v-model="formData.vProposalRefNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="125"
        label="供货商报价参考号"
        @click="vProposalRefNoRef.focus()"
      />
      <van-field
        v-model="formData.signSite"
        readonly
        label-width="105"
        :right-icon="readonly ? '' : 'edit'"
        label="签约地点"
        @click="selectSignSite"
      />
      <FieldDate 
        v-model="formData.validTo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="合同有效日期"
        value-format="yyyy-MM-dd"
      />
      <FieldSelect 
        v-model="formData.dlvTerm"
        fieldName="dlvTerm"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="交货方式"
        :columns="Storage.get('enumList').poDlvTerm"
      />
      <van-field
        ref="notifyDaysRef"
        v-model="formData.notifyDays"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="交货前通知天数"
        @click="notifyDaysRef.focus()"
        type="number"
      />
      <FieldSelect 
        v-model="formData.payTerm"
        fieldName="payTerm"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="付款类型"
        :columns="Storage.get('enumList').payType"
      />
      <FieldDate 
        v-model="formData.payDate"
        label-width="105"
        label="预付款日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        ref="payDetailRef"
        v-model="formData.payDetail"
        :readonly="readonly"
        label-width="105"
        label="付款详情"
        :right-icon="readonly ? '' : 'edit'"
        @click="payDetailRef.focus()"
      />
      <van-field
        ref="remarkRef"
        v-model="formData.remark"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="备忘录"
        @click="remarkRef.focus()"
      />
      <van-field
        ref="quatityPeriodRef"
        v-model="formData.quatityPeriod"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="130"
        label="供方对质量负责期限"
        @click="quatityPeriodRef.focus()"
      />
      <van-field
        ref="quatityRef"
        v-model="formData.quatity"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="质量标准"
        type="textarea"
        rows="1"
        autosize
        @click="quatityRef.focus()"
      />
      <van-field
        ref="deliveryRef"
        v-model="formData.delivery"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="交货期限"
        @click="deliveryRef.focus()"
      />
      <van-field
        ref="transAndFeeRef"
        v-model="formData.transAndFee"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="130"
        label="运输方式及费用承担"
        type="textarea"
        rows="1"
        autosize
        @click="transAndFeeRef.focus()"
      />
      <van-field
        ref="wareLocRef"
        v-model="formData.wareLoc"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="130"
        label="合同交货地点"
        type="textarea"
        rows="1"
        autosize
        @click="wareLocRef.focus()"
      />
      <van-field
        ref="cfmCommentRef"
        v-model="formData.cfmComment"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="130"
        label="发票开具"
        type="textarea"
        rows="1"
        autosize
        @click="cfmCommentRef.focus()"
      />
      <van-field
        ref="effecteMemoRef"
        v-model="formData.effecteMemo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="130"
        type="textarea"
        rows="1"
        autosize
        label="包装标准、包装物的供应和回收"
        @click="effecteMemoRef.focus()"
      />
      <FieldSelect 
        v-model="formData.control1"
        fieldName="control1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="诉讼地"
        :columns="[
          {
            value: 'A',
            label: '合同签订地',
          },
          {
            value: 'B',
            label: '原告方所在地',
          },
        ]"
      />
    </van-form>
    <SignSiteSelect
      ref="signSiteSelectRef"
      @handleAdd="handleAddSignSite"
    />
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import SignSiteSelect from './SignSiteSelect.vue'
  import Storage from '@/utils/storage'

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
  const signSiteSelectRef = ref(null)
  const vProposalRefNoRef = ref(null)
  const remarkRef = ref(null)
  const payDetailRef = ref(null)
  const notifyDaysRef = ref(null)
  const quatityPeriodRef = ref(null)
  const quatityRef = ref(null)
  const deliveryRef = ref(null)
  const transAndFeeRef = ref(null)
  const wareLocRef = ref(null)
  const cfmCommentRef = ref(null)
  const effecteMemoRef = ref(null)

  const handleAddSignSite = (row) => {
    formData.value.signSite = row.value
  }

  const selectSignSite = () => {
    signSiteSelectRef.value.show()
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
  .detail-base-info {
    height: calc(100vh - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
</style>