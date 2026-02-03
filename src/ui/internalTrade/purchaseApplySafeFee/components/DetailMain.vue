<template>
  <div class="detail-main">
    <van-form>
      <FieldSelect
        v-model="formData.orgCoNo"
        fieldName="orgCoNo"
        label-width="105"
        label="平台公司"
        :customFieldName="{
          text: 'orgName',
          value: 'orgNo',
        }"
        :columns="Storage.get('orgCoList')"
      />
      <van-field
        v-model="formData.poNo"
        readonly
        label-width="105"
        label="采购申请单号"
      />
      <van-field
        v-model="formData.empName"
        readonly
        label-width="105"
        label="申请人"
      />
      <FieldDate
        v-model="formData.applyDate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="申请日期"
        value-format="yyyy-MM-dd"
      />
      <FieldSelect
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <FieldSelect
        v-model="formData.deptType"
        fieldName="deptType"
        required
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="部门类型"
        :columns="deptTypeList"
      />
      <FieldSelect
        v-model="formData.poType"
        fieldName="poType"
        required
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="安全经费类型"
        :columns="poTypeList"
      />
      <!-- @change="hanleChangePoType" -->
      <!-- <FieldSelect
        v-model="formData.wjxfl1"
        fieldName="wjxfl1"
        :required="formData.poType == 1 || formData.poType == 5"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="五金细分类"
      /> -->
      <van-field
        :readonly="readonly"
        label-width="105"
        label="五金细分类"
        @click="handleWjxfl1Click"
      >
        <template #input>
          <input
            :disabled="readonly"
            ref="wjxfl1Ref"
            :value="getWjxfl1"
            style="border: none; text-align: right"
          />
        </template>
        <template #right-icon v-if="!readonly">
          <van-icon name="edit" @click="handleWjxfl1Click" />
        </template>
      </van-field>
      <FieldSelect
        v-model="formData.poStatus"
        fieldName="poStatus"
        label-width="105"
        label="关闭状态"
        :columns="poStatusList"
      />
      <van-field
        v-model="formData.poAmount"
        readonly
        label-width="105"
        label="申购金额(元)"
      />
      <van-field
        ref="pdtQualityRef"
        v-model="formData.pdtQuality"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="产品质量标准"
        @click-right-icon="pdtQualityRef.focus()"
      />
      <van-field
        ref="remarkRef"
        v-model="formData.remark"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="备注"
        @click-right-icon="remarkRef.focus()"
      />
    </van-form>
    <MuiltipleDialog
      ref="muiltipleDialogRef"
      :options="wjxfl1List"
      title="五金细分类"
      @confirm="handleWjxfl1Confirm"
    />
  </div>
</template>

<script setup>
  import { watch, ref, computed } from 'vue'
  import { Dialog } from 'vant'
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
    btnEditShow: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  let formData = ref(props.modelValue)
  const pdtQualityRef = ref(null)
  const remarkRef = ref(null)
  const wjxfl1Ref = ref(null)
  const deptTypeList = [
    { label: '研究所', value: '研究所' },
    { label: '品管部', value: '品管部' },
    { label: '环保部', value: '环保部' },
    { label: '安全部', value: '安全部' },
    { label: '生产车间', value: '生产车间' },
    { label: '人事行政', value: '人事行政' },
    { label: 'IT部', value: 'IT部' },
    { label: '其他', value: '其他' },
  ]
  const poTypeList = [
    { label: '设施设备', value: 100 },
    { label: '应急', value: 101 },
    { label: '风险隐患', value: 102 },
    { label: '安标化评估', value: 103 },
    { label: 'PPE', value: 104 },
    { label: '培训和奖励', value: 105 },
    { label: '四新费用', value: 106 },
    { label: '检验校验', value: 107 },
    { label: '安责险', value: 108 },
    { label: '其他安全费用', value: 109 },
  ]
  const wjxfl1List = [
    { label: '电气', value: 0 },
    { label: '仪表', value: 1 },
    { label: '设备', value: 2 },
    { label: '其他', value: 3 },
  ]
  const poStatusList = [
    { label: '关闭', value: 'C1' },
    { label: '正常', value: 'U' },
  ]

  const getWjxfl1 = computed(() => {
    let getWjxfl1s = []
    if (formData.value.wjxfl1) {
      wjxfl1List.forEach((item) => {
        if (formData.value.wjxfl1.includes(item.value)) {
          getWjxfl1s.push(item.label)
        }
      })
      return getWjxfl1s
    } else {
      return ''
    }
  })
  const muiltipleDialogRef = ref()

  const handleWjxfl1Click = () => {
    if (props.readonly) return
    muiltipleDialogRef.value.show(formData.value.wjxfl1)
  }
  const handleWjxfl1Confirm = (value) => {
    formData.value.wjxfl1 = value
  }
  // const hanleChangePoType = (value) => {
  //   if (value !== 1 && value !== 5 && formData.value.items.length > 0) {
  //     Dialog.confirm({
  //       title: '提示',
  //       message: '切换采购类型，将会删除分录中的明细，是否继续？',
  //       type: 'warning',
  //     })
  //       .then(() => {
  //         formData.value.filterItems.push(...formData.value.items)
  //         formData.value.items = []
  //       })
  //       .catch((err) => {
  //         emits('hanleChangePoType')
  //         console.log(err)
  //       })
  //   }
  // }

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

<style scoped>
  .popup-bg {
    background: rgba(0, 0, 0, 0.8);
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2;
  }
  .btn {
    display: flex;
    justify-content: space-between;
  }
  .cancle {
    padding: 15px 0px 15px 18px;
    font-size: 18px;
    font-weight: bold;
  }
  .confirm {
    padding: 15px 18px 15px 0px;
    font-size: 18px;
    font-weight: bold;
  }
  .popup {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 100;
    width: 100%;
    height: 400px;
    overflow: auto;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    background: #fff;
  }
  .item {
    padding: 0 15px;
    width: 100%;
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #f7f8f9;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .selected {
    width: 16px;
    height: 16px;

    background-size: 16px auto;
  }
</style>
