<template>
  <div class="detail-change-record">
    <van-collapse
      v-model="active"
      accordion
    >
      <van-collapse-item
        v-for="(item, index) in formData.versionItems"
        :title="setTitle(item, index)"
        :key="item.pkid"
        >
        <van-form>
          <van-field
            label-width="85"
            v-model="item.auditname"
            readonly
            label="审批状态"
          />
          <FieldSelect 
            v-model="item.history"
            fieldName="history"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label-width="80"
            label="生效与失效"
            :columns="historyList"
          />
          <van-field
            label-width="85"
            v-model="item.docno"
            readonly
            label="申请单"
          />
          <FieldSelect 
            v-model="item.applytype"
            fieldName="applytype"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label-width="60"
            label="申请类型"
            :columns="applytypeList"
          />
          <van-field
            label-width="85"
            v-model="item.abbreviation"
            readonly
            label="客户简称"
          />
          <van-field
            label-width="85"
            v-model="item.conamec"
            readonly
            label="客户名称"
          />
          <van-field
            label-width="85"
            v-model="item.taxno"
            readonly
            label="社会信用代码"
          />
          <van-field
            label-width="85"
            v-model="item.orggroup"
            readonly
            label="平台体系"
          />
          <van-field
            label-width="85"
            v-model="item.employeename"
            readonly
            label="业务员"
          />
          <van-field
            label-width="85"
            v-model="item.empname"
            readonly
            label="申请人"
          />
          <van-field
            label-width="85"
            v-model="item.contactDate"
            readonly
            label="申请日期"
          />
          <van-field
            label-width="85"
            v-model="item.legalman"
            readonly
            label="法人"
          />
          <van-field
            label-width="85"
            v-model="item.accno"
            readonly
            label="法人身份证号"
          />
          <van-field
            label-width="85"
            v-model="item.addr2"
            readonly
            label="增值税地址"
          />
          <van-field
            label-width="85"
            v-model="item.phone2"
            readonly
            label="增值税电话"
          />
          <van-field
            label-width="85"
            v-model="item.bankname2"
            readonly
            label="开户银行"
          />
          <van-field
            label-width="85"
            v-model="item.accountno2"
            readonly
            label="银行账号"
          />
          <van-field
            label-width="85"
            v-model="item.contact"
            readonly
            label="联系人"
          />
          <van-field
            label-width="85"
            v-model="item.phone"
            readonly
            label="联系人电话"
          />
          <van-field
            label-width="85"
            v-model="item.strLoginLanguage"
            readonly
            label="联系人身份证"
          />
          <van-field
            label-width="85"
            v-model="item.snapsno"
            readonly
            label="联行号"
          />
          <van-field
            label-width="85"
            v-model="item.countrye"
            readonly
            label="国家/地区"
          />
          <van-field
            label-width="85"
            v-model="item.statee"
            readonly
            label="州/省"
          />
          <van-field
            label-width="85"
            v-model="item.citye"
            readonly
            label="城市"
          />
          <van-field
            label-width="85"
            v-model="item.coaddre"
            readonly
            label="地址"
          />
          <FieldSelect 
            v-model="item.vndcst"
            fieldName="vndcst"
            :readonly="readonly"
            :right-icon="readonly ? '' : 'edit'"
            label-width="60"
            label="客户组"
            :columns="Storage.get('enumList').hytype"
          />
          <van-field
            label-width="85"
            v-model="item.email"
            readonly
            label="Email"
          />
          <van-field
            label-width="85"
            v-model="item.registeredCap"
            readonly
            label="注册资本"
          />
          <van-field
            label-width="85"
            v-model="item.workingArea"
            readonly
            label="经营范围"
          />
          <van-field
            label-width="85"
            v-model="item.cotype"
            readonly
            label="用印人"
          />
          <van-field
            label-width="85"
            v-model="item.title"
            readonly
            label="用印人电话"
          />
          <van-field
            label-width="85"
            v-model="item.authority"
            readonly
            label="用印人身份证"
          />
          <van-field
            label-width="85"
            v-model="item.background"
            readonly
            label="企业背景"
          />
          <van-field
            label-width="85"
            v-model="item.appraisement"
            readonly
            label="备注"
          />
          <van-cell title="操作行" v-if="!readonly">
            <template #right-icon>
              <van-button
                color="#e85452"
                square
                size="small"
                type="danger"
                icon="delete"
                text="删除"
                style="height: 26px; width: 64px"
                @click="handleDelete(index)"
              />
            </template>
          </van-cell>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch, computed } from 'vue'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const active = ref(0)
  const historyList = [
    { label: '启用', value: 0 },
    { label: '作废', value: 1 },
  ]
  const applytypeList = [
    { name: '新增', code: '1' },
    { name: '变更', code: '2' },
  ]

  const setTitle = computed(() => (item, index) => {
    return index + 1 + '.' + item.docno + (item.auditname ?  '-' + item.auditname : '')
  })

  const handleDelete = (index) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可删除!' })
      return
    }
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前银行账号吗',
    })
    .then(() => {
      if (
        formData.value.versionItems[index].pkid ||
        formData.value.versionItems[index].pkid == 0
      ) {
        formData.value.filterVersionItems.push(formData.value.versionItems[index])
      }
      formData.value.versionItems.splice(index, 1)
    })
    .catch((err) => {
      console.log(err)
    })
  }

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, { deep: true, immediate: true })
</script>

<style lang="less" scoped>
  .detail-change-record {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow-y: scroll;
  }
</style>