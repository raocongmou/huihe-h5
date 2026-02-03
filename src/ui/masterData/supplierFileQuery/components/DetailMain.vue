<template>
  <div class="detail-main">
    <van-form>
      <van-field
        v-model="formData.vendorno1"
        readonly
        label-width="105"
        label="往来编号"
      />
      <van-field
        v-model="formData.sapcode"
        readonly
        label-width="105"
        label="SAP供应商编码"
      />
      <van-field
        v-model="formData.empname"
        readonly
        label-width="105"
        label="申请人"
      />
      <van-field
        v-model="formData.contactDate"
        readonly
        label-width="105"
        label="申请日期"
      />
      <van-field
        readonly
        label-width="105"
        name="radio"
        label="供应商类型"
      >
        <template #input>
          <van-radio-group
            v-model="formData.type6"
            direction="horizontal"
            disabled
            style="margin-left: 10px"
          >
            <van-radio name="A">境内</van-radio>
            <van-radio name="B">境外</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field
        v-model="formData.conamec"
        readonly
        label-width="105"
        label="供应商名称"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        v-model="formData.abbreviation"
        readonly
        label-width="105"
        label="供应商简称"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        v-model="formData.zjm"
        readonly
        label-width="105"
        label="助记码"
      />
      <van-field
        v-model="formData.taxno"
        readonly
        label-width="105"
        label="信用代码"
      />
      <van-field
        v-model="formData.bankname"
        readonly
        label-width="105"
        label="所属银行"
      />
      <van-field
        v-model="formData.snapsno"
        readonly
        label-width="105"
        label="联行号"
      />
      <van-field
        v-model="formData.bankname2"
        readonly
        label-width="105"
        label="开户行名称"
      />
      <van-field
        v-model="formData.accountno2"
        readonly
        label-width="105"
        label="银行账号"
      />
      <van-field
        v-model="formData.addr2"
        readonly
        label-width="105"
        label="开户地址"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        v-model="formData.phone2"
        readonly
        label-width="105"
        label="开户电话"
      />
      <van-field
        v-model="computedVndcst"
        readonly
        label-width="105"
        label="账户组"
      />
      <van-field
        v-model="formData.contact"
        readonly
        label-width="105"
        label="联系人"
      />
      <van-field
        v-model="formData.phone"
        readonly
        label-width="105"
        label="联系人电话"
      />
      <van-field
        v-model="formData.legalman"
        readonly
        label-width="105"
        label="法人"
      />
      <van-field
        v-model="formData.accno"
        readonly
        label-width="105"
        label="法人身份证号"
      />
      <van-field
        v-model="formData.countrye"
        readonly
        label-width="105"
        label="国家/地区"
      />
      <van-field
        v-model="formData.statee"
        readonly
        label-width="105"
        label="州/省"
      />
      <van-field
        v-model="formData.citye"
        readonly
        label-width="105"
        label="城市"
      />
      <van-field
        v-model="formData.coaddre"
        readonly
        label-width="105"
        label="地址"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        v-model="formData.email"
        readonly
        label-width="105"
        label="Email"
      />
      <van-field
        v-model="formData.strLoginLanguage"
        readonly
        label-width="105"
        label="联系人身份证"
      />
      <van-field
        v-model="formData.registeredCap"
        readonly
        label-width="105"
        label="注册资本(万元)"
        type="number"
      />
      <van-field
        v-model="formData.workingArea"
        readonly
        label-width="105"
        label="经营范围"
      />
      <van-field
        v-model="formData.strAuditFlag"
        readonly
        label-width="105"
        label="账期(天数)"
      />
      <van-field
        v-model="formData.cotype"
        readonly
        label-width="105"
        label="用印人"
      />
      <van-field
        v-model="formData.title"
        readonly
        label-width="105"
        label="用印人电话"
      />
      <van-field
        v-model="formData.authority"
        readonly
        label-width="105"
        label="用印人身份证"
      />
      <van-field
        v-model="formData.ipname"
        readonly
        label-width="85"
        label="网页"
      />
      <van-field
        v-model="formData.fax"
        readonly
        label-width="85"
        label="传真"
      />
      <van-field
        v-model="formData.zipcode"
        readonly
        label-width="85"
        label="邮编"
      />
      <van-field
        v-model="formData.background"
        readonly
        label-width="105"
        label="企业背景"
      />
      <!-- <FieldSelect
        v-model="formData.auditstatus"
        fieldName="auditstatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      /> -->
      <van-field
        v-model="formData.appraisement"
        readonly
        label-width="105"
        label="备注"
      />
      <van-field
        v-model="formData.sapcode"
        readonly
        label-width="105"
        label="SAP供应商编码"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { watch, computed, ref } from 'vue'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })

  const emits = defineEmits(['update:modelValue'])
  let formData = ref(props.modelValue)

  const computedVndcst = computed(() => {
    let vndcst = formData.value.grade
    let { zhgroup } = Storage.get('enumList')
    for (var i = 0; i < zhgroup.length; i++) {
      if (zhgroup[i].value === vndcst) {
        return zhgroup[i].label
      }
    }
    return ''
  })

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-main {
    height: calc(100vh - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
  ::v-deep(.van-field__control--custom) {
    justify-content: end;
    .van-radio--horizontal:nth-child(2) {
      margin-right: 0;
    }
  }
</style>