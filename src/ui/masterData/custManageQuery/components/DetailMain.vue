<template>
  <div class="detail-main">
    <van-form>
      <van-field
        v-model="formData.vendorno1"
        readonly
        label-width="105"
        label="客户编号"
      />
      <van-field
        v-model="formData.sapcode"
        readonly
        label-width="105"
        label="SAP客户编码"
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
        label="客户类型"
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
        label="客户名称"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        v-model="formData.abbreviation"
        readonly
        label-width="105"
        label="客户简称"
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
        label="社会信用代码"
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
        v-model="formData.addr2"
        readonly
        label-width="105"
        label="增值税开票地址"
      />
      <van-field
        v-model="formData.phone2"
        readonly
        label-width="105"
        label="增值税电话"
      />
      <van-field
        v-model="formData.bankname2"
        readonly
        label-width="105"
        label="开户银行"
      />
      <van-field
        v-model="formData.accountno2"
        readonly
        label-width="105"
        label="银行账号"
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
        v-model="formData.strLoginLanguage"
        readonly
        label-width="105"
        label="联系人身份证"
      />
      <van-field
        v-model="formData.snapsno"
        readonly
        label-width="105"
        label="联行号"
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
        v-model="computedVndcst"
        readonly
        label-width="105"
        label="客户组"
      />
      <van-field
        v-model="formData.email"
        readonly
        label-width="105"
        label="Email"
      />
      <van-field
        v-model="formData.registeredCap"
        readonly
        label-width="105"
        label="注册资本"
        type="number"
      />
      <van-field
        v-model="formData.workingArea"
        readonly
        label-width="105"
        label="经营范围"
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
        v-model="formData.background"
        readonly
        label-width="105"
        label="企业背景"
      />
      <van-field
        v-model="formData.appraisement"
        readonly
        label-width="105"
        label="备注"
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
    let vndcst = formData.value.vndcst
    let { hytype } = Storage.get('enumList')
    for (var i = 0; i < hytype.length; i++) {
      if (hytype[i].value === vndcst) {
        return hytype[i].label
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