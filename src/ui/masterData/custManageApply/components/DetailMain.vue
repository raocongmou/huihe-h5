<template>
  <div class="detail-main">
    <van-form ref="formRef">
      <van-field
        v-model="formData.docno"
        readonly
        label-width="105"
        label="申请单号"
        placeholder="系统生成，无需输入"
      />
      <FieldSelect 
        v-model="formData.applytype"
        fieldName="applytype"
        label-width="60"
        label="申请类型"
        :columns="applytypeList"
      />
      <van-field
        v-model="formData.ContactDate"
        readonly
        label-width="105"
        label="申请日期"
        placeholder="系统生成，无需输入"
      />
      <van-field
        v-model="formData.empname"
        readonly
        label-width="105"
        label="申请人"
      />
      <FieldSelect 
        v-model="formData.auditname"
        fieldName="auditname"
        label-width="60"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus"
      />
      <van-field
        readonly
        required
        label-width="105"
        name="radio"
        label="客户类型"
        :rules="ValidateModel.type6"
      >
        <template #input>
          <van-radio-group
            v-model="formData.type6"
            direction="horizontal"
            :disabled="readonly"
            style="margin-left: 10px"
          >
            <van-radio name="A">境内</van-radio>
            <van-radio name="B">境外</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field
        ref="conamecRef"
        v-model="formData.conamec"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.conamec : []"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="conamecRef.focus()"
        label-width="105"
        label="客户名称"
      />
      <van-field
        ref="abbreviationRef"
        required
        v-model="formData.abbreviation"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="abbreviationRef.focus()"
        label-width="105"
        label="客户简称"
      />
      <van-field
        ref="taxnoRef"
        v-model="formData.taxno"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="taxnoRef.focus()"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.taxno : []"
        label-width="105"
        label="信用代码"
      />
      <van-field
        ref="addr2Ref"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.addr2 : []"
        v-model="formData.addr2"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="addr2Ref.focus()"
        label-width="105"
        label="增值税地址"
      />
      <van-field
        ref="phone2Ref"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.phone2 : []"
        v-model="formData.phone2"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="phone2Ref.focus()"
        label-width="105"
        label="增值税电话"
      />
      <van-field
        ref="bankname2Ref"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.bankname2 : []"
        v-model="formData.bankname2"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="bankname2Ref.focus()"
        label-width="105"
        label="开户银行"
      />
      <van-field
        ref="accountno2Ref"
        :required="formData.type6 === 'A'"
        :rules="formData.type6 === 'A' ? ValidateModel.rules.accountno2 : []"
        v-model="formData.accountno2"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="accountno2Ref.focus()"
        label-width="105"
        label="银行账号"
      />
      <FieldSelect 
        v-model="formData.vndcst"
        fieldName="vndcst"
        required
        :rules="ValidateModel.rules.vndcst"
        label-width="60"
        label="客户组"
        :columns="Storage.get('enumList').hytype"
      />
      <van-field
        ref="contactRef"
        required
        :rules="ValidateModel.rules.contact"
        v-model="formData.contact"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="contactRef.focus()"
        label-width="105"
        label="联系人"
      />
      <van-field
        ref="phoneRef"
        required
        :rules="ValidateModel.rules.phone"
        v-model="formData.phone"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="phoneRef.focus()"
        label-width="105"
        label="电话"
      />
      <van-field
        ref="countryeRef"
        v-model="formData.countrye"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="countryeRef.focus()"
        label-width="105"
        label="国家/地区"
      />
      <van-field
        ref="stateeRef"
        v-model="formData.statee"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="stateeRef.focus()"
        label-width="105"
        label="州/省"
      />
      <van-field
        ref="cityeRef"
        v-model="formData.citye"
        :readonly="readonly"
        label-width="105"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="cityeRef.focus()"
        label="城市"
      />
      <van-field
        ref="coaddreRef"
        v-model="formData.coaddre"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="coaddreRef.focus()"
        label-width="105"
        label="地址"
        type="textarea"
        autosize
        :rows="1"
      />
      <van-field
        ref="emailRef"
        :required="formData.type6 === 'B'"
        :rules="formData.type6 === 'B' ? ValidateModel.rules.email : []"
        v-model="formData.email"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="emailRef.focus()"
        label-width="105"
        label="Email"
      />
      <van-field
        ref="registeredCapRef"
        v-model="formData.registeredCap"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="registeredCapRef.focus()"
        label-width="105"
        type="number"
        label="注册资本"
      />
      <van-field
        ref="zcdzRef"
        v-model="formData.zcdz"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="zcdzRef.focus()"
        label-width="105"
        label="注册地址"
      />
      <van-field
        ref="legalmanRef"
        v-model="formData.legalman"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="legalmanRef.focus()"
        label-width="105"
        label="法人姓名"
      />
      <van-field
        ref="accnoRef"
        v-model="formData.accno"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="accnoRef.focus()"
        :rules="ValidateModel.rules.accno"
        label-width="105"
        label="法人身份证号"
      />
      <van-field
        ref="snapsnoRef"
        v-model="formData.snapsno"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="snapsnoRef.focus()"
        label-width="105"
        label="联行号"
      />
      <van-field
        ref="strLoginLanguageRef"
        v-model="formData.strLoginLanguage"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="strLoginLanguageRef.focus()"
        label-width="105"
        label="联系人身份证"
      />
      <van-field
        ref="cotypeRef"
        v-model="formData.cotype"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="cotypeRef.focus()"
        label-width="105"
        label="用印人"
      />
      <van-field
        ref="titleRef"
        v-model="formData.title"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="titleRef.focus()"
        label-width="105"
        label="用印人电话"
      />
      <van-field
        ref="authorityRef"
        v-model="formData.authority"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="authorityRef.focus()"
        label-width="105"
        label="用印人身份证"
      />
      <van-field
        ref="backgroundRef"
        v-model="formData.background"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="backgroundRef.focus()"
        label-width="105"
        label="企业背景"
      />
      <van-field
        ref="appraisementRef"
        v-model="formData.appraisement"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="appraisementRef.focus()"
        label-width="105"
        label="备注"
      />
      <van-field
        v-model="formData.sapcode"
        readonly
        label-width="105"
        label="SAP编号"
        placeholder="系统生成，无需输入"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { watch, computed, ref } from 'vue'
  import { ValidateModel } from '../model'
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
  let formData = ref(props.modelValue)
  const formRef = ref()
  const abbreviationRef = ref() // 客户简称
  const conamecRef = ref() // 客户名称
  const taxnoRef = ref() // 社会信用代码
  const addr2Ref = ref() // 增值税地址
  const phone2Ref = ref() // 增值税电话
  const bankname2Ref = ref() // 开户银行
  const accountno2Ref = ref() // 银行账号
  const contactRef = ref() // 联系人
  const phoneRef = ref() // 电话
  const countryeRef = ref() // 国家/地区
  const stateeRef = ref() // 州/省
  const cityeRef = ref() // 城市
  const coaddreRef = ref() // 地址
  const emailRef = ref() // Email
  const registeredCapRef = ref() // 注册资本
  const zcdzRef = ref() // 注册地址
  const legalmanRef = ref() // 法人姓名
  const accnoRef = ref() // 法人身份证号
  const snapsnoRef = ref() // 用印人
  const strLoginLanguageRef = ref() // 联系人身份证
  const cotypeRef = ref() // 用印人
  const titleRef = ref() // 用印人电话
  const authorityRef = ref() // 用印人身份证
  const backgroundRef = ref() // 企业背景
  const appraisementRef = ref() // 备注
  const applytypeList = [
    { value: '1', label: '新建客户' },
    { value: '2', label: '变更（基本信息）' },
  ]

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({
    formRef,
  })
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