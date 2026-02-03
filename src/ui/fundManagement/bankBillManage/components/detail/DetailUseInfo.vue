<template>
  <div class="detail-use-info">
    <div class="add_goods_btn" v-if="btnCancelShow">
      <van-button
        type="default"
        size="small"
        icon="plus"
        color="#2394f2"
        style="width: 95%"
        @click="btnAddGoods"
      >
        添加
      </van-button>
    </div>
    <div :class="setGoodsClass">
      <van-collapse
        v-model="pdtItemsActiveIndex"
        accordion
      >
        <template v-for="(item, index) in formData.items" :key="index">
          <van-collapse-item
            :name="index"
            :title="setTitle(item, index)"
          >
            <van-form>
              <van-field
                label-width="68"
                required
                v-model="item.invoiceNo"
                readonly
                label="发票号"
              />
              <van-field
                :ref="(el) => setRefMap(el, 'totalMoneyRef' + index)"
                label-width="146"
                v-model="item.totalMoney"
                :readonly="readonly"
                label="发票应收汇金额(原币)"
                :right-icon="readonly ? '' : 'edit'"
                @click-right-icon="totalMoneyRefs['totalMoneyRef' + index].focus()"
              />
              <van-field
                label-width="68"
                v-model="item.employeeName"
                readonly
                label="业务员"
              />
              <van-field
                label-width="68"
                v-model="item.orgName"
                readonly
                label="部门"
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
                    @click="handleDeleteGoods(item, index)"
                  />
                </template>
              </van-cell>
            </van-form>
          </van-collapse-item>
        </template>
      </van-collapse>
    </div>
    <ExpNoticNoDialog ref="expNoticNoDialogRef" @handleAdd="handleAddExpNoticNo" />
  </div>
</template>

<script setup>
  import { watch, ref, computed, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import ExpNoticNoDialog from './ExpNoticNoDialog.vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
  })

  const formData = ref({ ...props.modelValue })
  const pdtItemsActiveIndex = ref(-1)
  const expNoticNoDialogRef = ref()
  let items = reactive({
    pkId: null,
    fpkId: null,
    invoiceNo: '',
    totalMoney: 0,
    totalMoneyStat: 0,
    settlementMoney: 0,
    settlementMoneyStat: 0,
    abroadCharge: 0,
    commision: 0,
    abroadBankCharge: 0,
    foreignCurrencyPostage: '',
    bankCharge: 0,
    postage: 0,
    otherCharge: 0,
    negotiatingInterest: 0,
    enterAccountMoney: 0,
    deptId: null,
    groupId: null,
    empId: null,
    verifyNo: '',
    pingZz: '',
    PingZh: null,
    acctMon: '',
    control10: null,
    objectNo: 'SD01',
    invCurrencyCode: '',
    protocolNo: '',
    serialCode: '',
    coNo: '',
    coName: '',
    coFee: 0,
    coFee1: 0,
    coFee2: 0,
    flag1: 0,
    flag2: 0,
    type1: '',
    type2: '',
    amount1: 0,
    amount2: 0,
    amount3: 0,
    amount4: 0,
    fee1: 0,
    fee2: 0,
    fee3: 0,
    fee4: 0,
    fee5: 0,
    fee6: 0,
    fee7: 0,
    fee8: 0,
    fee9: 0,
    exchRate1: 0,
    exchRate2: 0,
    memo: '',
    dzType: '',
    flag3: 0,
    flag4: 0,
    pkIdD: null,
    acctDate: null,
    tzId: null,
    tzId1: null,
    acctOrder: 0,
    amount5: 0,
    amount6: 0,
    amount7: 0,
    amount8: 0,
    flag5: 0,
    flag6: 0,
    invNo1: '',
    orgCoNo: '',
    orgNo: '',
    employeeNo: '',
    orgName: '',
    employeeName: '',
    audtiorNo: '',
    acctorNo: '',
    orderNo: '',
    ContractNo: '',
    accountant: 0,
    exportDate: null,
    cfmDate: null,
    orderType: '',
    baseSource: '',
    invId: null,
    confirm: 'N',
    confirmDate: null,
    confirmNo: '',
  })
  let totalMoneyRefs = reactive({})
  // 当前是新增商品名称还是编辑商品名称
  const emits = defineEmits(['update:modelValue'])
  const setGoodsClass = computed(() => {
    return [props.btnCancelShow ? 'goods-active' : '', 'goods_list']
  })
  const setRefMap = (el, item) => {
    if (el && item) {
      totalMoneyRefs[`${item}`] = el
    }
  }
  const setTitle = computed(() => (item, index) => {
    if(item.invoiceNo) {
      return index + 1 + '.' + item.invoiceNo
    } else if (item.employeeName) {
      return index + 1 + '.' + item.employeeName
    } else if (item.invoiceNo && item.employeeName) {
      return index + 1 + '.' + item.invoiceNo + '-' + item.employeeName
    } else {
      return index + 1 + '.'
    }
  })
  //点击添加商品
  const btnAddGoods = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    if (!formData.value.acctorNo1) {
      expNoticNoDialogRef.value.show()
    }
  }

  const handleAddExpNoticNo = (selections) => {
    handleAddGoods(selections)
    expNoticNoDialogRef.value.hide()
  }

  // 添加商品
  const handleAddGoods = (selections) => {
    if (selections && selections.length) {
      selections.forEach((item) => {
        let detail = Object.assign({}, items)
        detail.invoiceNo = item.orderNo.trim()
        detail.objectNo = 'SD01'
        detail.employeeNo = item.employeeNo
        detail.orgNo = item.orgNo
        detail.employeeName = item.employeeName
        detail.orgName = item.orgName
        formData.value.items.push(detail).value
      })
    }
  }

  //删除明细
  const handleDeleteGoods = (item, index) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可删除!' })
      return
    }
    Dialog.confirm({
      title: '提示',
      message: `确认删除${item.invoiceNo + '-' + item.employeeName}商品吗?`,
    }).then(() => {
      doDeletePdtItem(index)
    }).catch((res) => {})
  }

  const doDeletePdtItem = (index) => {
    if (formData.value.items[index].isMid) {
      var len = formData.value.filterItems.length
      formData.value.filterItems[len] = formData.value.items[index]
    }
    formData.value.items.splice(index, 1)
  }

  // 处理商品信息是否录入
  const commodityInfo = () => {
    let isCorrect = true
    if (!formData.value.items.length > 0) {
      isCorrect = false
      Notify({ type: 'warning', message: '请新增商品' })
    } else {
      // 判断商品里面的数据有没有填写完整
      for (let i = 0; i < formData.value.items.length; i++) {
        let { quantity, unitPrice, atr, amount } = formData.value.items[i]
        if (!quantity) {
          Notify({
            type: 'warning',
            message: '请输入第' + (i + 1) + '个商品的下单数量',
          })
          isCorrect = false
          break
        }

        if (quantity < 0 || quantity == 0) {
          Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的下单数量不能小于或等于0',
          })
          isCorrect = false
          break
        }
        if (!unitPrice && formData.value.saleType !== '4085') {
          Notify({
            type: 'warning',
            message: '请输入第' + (i + 1) + '个商品的物料单价',
          })
          isCorrect = false
          break
        }
        if (
          (unitPrice < 0 || unitPrice == 0) &&
          formData.value.saleType !== '4085'
        ) {
          Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的物料单价不能小于或等于0',
          })
          isCorrect = false
          break
        }
        if (amount == 0)
          return Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的金额不能为0',
          })
      }
    }
    return isCorrect
  }

  // 金额相关处理
  const beforeInput = (value) => {
    return value.replace(/\-/g, '')
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({ commodityInfo })
</script>

<style lang="less" scoped>
  .detail-use-info {
    height: auto;
    .add_goods_btn {
      height: 31.98px;
      display: flex;
      justify-content: center;
    }
    .goods_list {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: calc(100% - 54.39px - 51.98px - 46px);
      overflow-y: scroll;
      &.goods-active {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 40px;
        height: calc(100% - 54.39px - 51.98px - 46px - 40px - 31.98px);
        overflow-y: scroll;
      }
    }
  }
</style>
