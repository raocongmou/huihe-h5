<template>
  <div class="detail-custom-declara-info">
    <van-collapse
      v-model="wlActive"
      accordion
    >
      <van-collapse-item title="物流信息">
        <van-form label-width="120">
          <van-field
            input-align="left"
            v-model="formData.invoice1Items[0].freightNo"
            readonly
            label="运输委托单号"
          />
          <van-field
            v-model="formData.invoice1Items[0].transtool"
            input-align="left"
            label="运输方式(报关用)"
            readonly
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].freightfee"
            label-width="160"
            label="运费支付方式"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].blnum"
            label="提单张数"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].shippfee"
            label="预计运费"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].preincidental"
            label="预计运杂费(CNY)"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].isotherfee"
            label="其它费用(CNY)"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].outvesselName"
            label="船名"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].shippline"
            label="运输公司"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].shipper"
            label="装运人"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].consignee"
            label="B/L AWB"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].notifyparty"
            label="通知人"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].goodsto"
            label="境外收货人"
          />
        </van-form>
      </van-collapse-item>
      <van-collapse-item title="保险信息">
        <van-form label-width="120">
          <van-field
            input-align="left"
            v-model="formData.invoice1Items[0].insurcoName"
            readonly
            label="保险公司"
          />
          <van-field
            v-model="formData.invoice1Items[0].assured"
            input-align="left"
            label="被保险人"
            readonly
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].claimaddr"
            label="赔付地点"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].insurplus"
            label="保险加成(%)"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].insuramount"
            label="投保金额"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].estiminsurfee"
            label="预计保费"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].applicant"
            label="投保联系人"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].apptel"
            label="联系电话"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].formarefNo"
            label="Form A编号"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].expcountry"
            label="贸易国/地区"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].goodsfrom"
            label="产地证发货人"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].goodsto"
            label="FROM CO"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].transmeens"
            label="产地证运输航线"
          />
        </van-form>
      </van-collapse-item>
      <van-collapse-item title="报关信息">
        <van-form label-width="120">
          <van-field
            input-align="left"
            v-model="formData.invoice1Items[0].controlb"
            readonly
            label="贸易方式"
          />
          <van-field
            v-model="formData.invoice1Items[0].permissionNo"
            input-align="left"
            label="许可证号"
            readonly
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].packingcost"
            label-width="160"
            label="包装费(美国/加拿大发票)"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].confirmNo"
            label="合同协议号"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].refranceno"
            label="备案号"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].othercost"
            label="国内运费(美国发票)"
            label-width="140"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].taxproperty"
            label="征收性质"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].custotherfee"
            label="杂费"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].domfrghtcharge"
            label="其他费用(美国发票)"
            label-width="140"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].exportDate"
            label="出口日期"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].expExchangerate"
            label="出口汇率"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].custman"
            label="报关员"
          />
          <van-field
            readonly
            input-align="left"
            v-model="formData.invoice1Items[0].contral"
            label="统计否"
            :formatter="contralFormatter"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].otherchar2"
            label="海关发票备注"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].documents"
            label="随附单据"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].otherchar1"
            label="报关单唛头及备注"
          />
          <van-field
            input-align="left"
            readonly
            type="textarea"
            rows="1"
            autosize
            v-model="formData.invoice1Items[0].dealcoName"
            label="经营单位"
          />
          <van-field
            input-align="left"
            readonly
            type="textarea"
            rows="1"
            autosize
            v-model="formData.invoice1Items[0].sendcoName"
            label="发货公司"
          />
          <van-field
            input-align="left"
            readonly
            v-model="formData.invoice1Items[0].manufactory"
            label="生产厂商"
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
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const wlActive = ref(0)
  const contralList = [
    { label: '是', value: 'Y' },
    { label: '否', value: 'N' },
  ]

  const contralFormatter = (value) => {
    if(value) {
      for(let i = 0; i < contralList.length; i++) {
        if(value == contralList[i].value || value == contralList[i].label) {
          return contralList[i].label
        }
      }
      return value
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
  .detail-custom-declara-info {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
  }
</style>