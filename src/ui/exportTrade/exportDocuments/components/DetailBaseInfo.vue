<template>
  <div class="detail-base-info">
    <van-form label-width="120">
      <van-field
        v-model="formData.dlvterm"
        input-align="left"
        label="价格条款"
        readonly
        :formatter="dlvtermFormatter"
      />
      <van-field
        v-model="formData.dlvport"
        input-align="left"
        label="价格口岸"
        readonly
      />
      <van-field
        v-model="formData.creditday"
        input-align="left"
        label="信用证天数"
        readonly
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.expectdays"
        label="付款期限"
        :formatter="expectdaysFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commodity"
        label="付款方式说明"
      />
      <van-field
        input-align="left"
        v-model="formData.transhipment"
        readonly
        label="转运"
        :formatter="transhipmentFormatter"
      />
      <van-field
        readonly
        input-align="left"
        label="分批"
        v-model="formData.partialshipment"
        :formatter="partialshipmentFormatter"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.ship_via"
        label="运输方式"
        :formatter="ship_viaFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.portdesignation"
        label="目的港"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.deliverplace"
        label="目的地"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.portshiping"
        label="装运港"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.exptport"
        label="离境口岸"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.pdtresource"
        label="境内货源地"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.transshipport"
        label="包装种类"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.shipmark"
        label="唛头信息"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.titleName"
        label="发票抬头人"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.creditNo"
        label="信用证号"
      />
      <van-field
        readonly
        input-align="left"
        label="开证日期"
        v-model="formData.issueDate"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.bank"
        label="开证银行"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.expDate"
        label="有效期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoiceDate"
        label="制作日期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.negobank"
        label="议付银行"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsnsign1"
        label="佣金类型1"
        :formatter="cmmsnsign1Formatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision1"
        label="比率1(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commamount1"
        label="金额1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsman1"
        label="佣金描述1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsnsign2"
        label="佣金类型2"
        :formatter="cmmsnsign1Formatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision2"
        label="比率2(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commamount2"
        label="金额2"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsman2"
        label="佣金描述2"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discountrate"
        label="折扣比率(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discount1"
        label="金额"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discComm"
        label="折扣描述"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const transhipmentList = [
    { value: 'Y', label: '是' },
    { value: 'N', label: '否' },
  ]
  const cmmsnsign1List = [
    { value: 'Y', label: '明佣' },
    { value: 'N', label: '暗佣' },
  ]

  const dlvtermFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').dlvTerm.length; i++) {
        if(row == storage.get('enumList').dlvTerm[i].value || row == storage.get('enumList').dlvTerm[i].label) {
          return storage.get('enumList').dlvTerm[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const expectdaysFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').expDay.length; i++) {
        if(row == storage.get('enumList').expDay[i].value || row == storage.get('enumList').expDay[i].label) {
          return storage.get('enumList').expDay[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const transhipmentFormatter = (row) => {
    if(row) {
      for(let i = 0; i < transhipmentList.length; i++) {
        if(row == transhipmentList[i].value || row == transhipmentList[i].label) {
          return transhipmentList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const partialshipmentFormatter = (row) => {
    if(row) {
      for(let i = 0; i < transhipmentList.length; i++) {
        if(row == transhipmentList[i].value || row == transhipmentList[i].label) {
          return transhipmentList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const ship_viaFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').shipVia.length; i++) {
        if(row == storage.get('enumList').shipVia[i].value || row == storage.get('enumList').shipVia[i].label) {
          return storage.get('enumList').shipVia[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const cmmsnsign1Formatter = (row) => {
    if(row) {
      for(let i = 0; i < cmmsnsign1List.length; i++) {
        if(row == cmmsnsign1List[i].value || row == cmmsnsign1List[i].label) {
          return cmmsnsign1List[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-base-info {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
  }
</style>