<template>
  <div class="detail">
    <NavBar />
    <Button :btns="DetailModel.btns(instance)" />
    <van-steps
      :active="active"
      @click-step="clickStep"
      active-color="#01b3ef"
      inactive-color="#dce1e5"
    >
      <van-step v-for="item in stepList">{{ item }}</van-step>
    </van-steps>
    <DetailMain
      v-if="indexValue == 0"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <DetailUseInfo 
      v-if="indexValue == 1"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <van-action-bar v-if="btnCancelShow">
      <van-action-bar-button
        text="上一步"
        color="#1989fa"
        @click="backStep"
        v-if="indexValue !== 0"
      />
      <van-action-bar-button
        text="下一步"
        color="#ff9c00"
        @click="nextStep"
        v-if="indexValue < 1"
      />
      <van-action-bar-button
        text="保存"
        color="#035aa7"
        @click="handleSave"
        v-if="
          indexValue == 1 &&
          (btnSaveShow || btnEditShow) &&
          editStatus !== 'view'
        "
      />
    </van-action-bar>
  </div>
</template>

<script setup>
  import { provide, ref, onMounted, getCurrentInstance } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { getDefaultOrgCoName } from '@/utils/user.setting'
  import { useRouter, useRoute } from 'vue-router'
  import { getBankSlipInfo, save } from '@/api/newProject/bankBillManage'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { DetailModel } from './model'
  import Storage from '@/utils/storage'
  import DetailMain from './components/detail/DetailMain.vue'
  import DetailUseInfo from './components/detail/DetailUseInfo.vue'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '收汇水单领用详情')
  const docentry = ref(null)
  const formData = ref({
    items: [],
    chargeItems: [],
    fileItems: [],
    pkId: 0,
    settlementNo: '',
    settlementDate: null,
    settlementBank: '',
    cmpId: '',
    currencyCode: 'CNY',
    totalMoney: 0,
    totalmoneyStat: 0,
    settlementMoney: 0,
    settlementMoneyStat: 0,
    exchangeRate: 1.0,
    exchangeRateStat: null,
    abroadCharge: 0,
    commision: 0,
    abroadBankCharge: 0,
    foreignCurrencyPostage: null,
    bankCharge: 0,
    postage: 0,
    otherCharge: 0,
    negotiatingDays: null,
    negotiatingRate: null,
    negotiatingInterest: null,
    enterAccountMoney: 0,
    applyNo: '',
    verifyNo: '',
    deptId: 0,
    groupId: 0,
    empId: 0,
    summary: '',
    control1: null,
    control2: null,
    control3: null,
    borrowm: null,
    inputDate: null,
    recType: null,
    PingZz: null,
    PingZh: null,
    acctMon: null,
    control10: null,
    voucherManId: null,
    lyDeptId: null,
    lyEmployeeId: null,
    lyEmpId: null,
    control4: null,
    xhRq: null,
    recType1: 'N',
    verifyFlag: null,
    verifyDate: null,
    purpose: null,
    verifyMan: null,
    exchRate1: null,
    exchRate2: null,
    exchRate3: null,
    exchRate4: null,
    exchRate5: null,
    exchRate6: null,
    acctFlag2: null,
    pingZz2: null,
    pingZh2: null,
    acctMon2: null,
    rzFlag: null,
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    amount1: null,
    amount2: null,
    amount3: null,
    amount4: null,
    amount5: null,
    amount6: null,
    serialCode: null,
    coNo: null,
    coName: null,
    payCoNo: null,
    fee1: null,
    fee2: null,
    fee3: null,
    fee4: null,
    fee5: null,
    fee6: null,
    amount7: null,
    amount8: null,
    flag5: null,
    flag6: null,
    acctMan2: null,
    orgCoNo: null,
    orgNo: null,
    employeeNo: null,
    empNo: null,
    audtiorNo: null,
    acctorNo: null,
    currencyType: null,
    docVersion: null,
    currentVersion: null,
    versionDate: null,
    acctorNo1: null,
    acctorNo2: null,
    currencyCode1: null,
    consignorId: null,
    consignorNo: null,
    consignorName: null,
    abroadChargeSd: null,
    otherChargeSd: null,
    negotiatingDaysSd: null,
    negotiatingInterestSd: null,
    negotiatingRateSd: null,
    settlementMoneySd: null,
    exchangeRateSd: null,
    enterAccountMoneySd: null,
    totalMoneySd: null,
    currencyCodeSd: null,
    exchangeRateStatSd: null,
    sdToInvExchangeRate: null,
    employeeId: null,
    recDate: null,
    cmpNo: null,
    baseSource: null,
    orgName: null,
    employeeName: null,
    empName: null,
    sapType: null,
    sapOrderNo: null,
    sapCreateDate: null,
    sapYear: null,
    cmpNameDisplay: '',
  })
  const oldFormData = ref(formData.value)
  const editStatus = ref('view')
  const readonly = ref(true)
  const detailGoodsRef = ref()
  const btnDeleteShow = ref(false)
  const btnSaveShow = ref(false)
  const btnEditShow = ref(false)
  const btnAuditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnPdfView = ref(false)
  const terminationShow = ref(false)
  const cancelTerminationShow = ref(false)
  //显示合同作废
  const btnContractCancelShow = ref(false)
  const btnCancelContractCancelShow = ref(false)
  const startValue = ref(0)
  const indexValue = ref(0)
  let $router = useRouter()
  let $route = useRoute()
  let stepList = ['主表信息', '领用信息']
  const active = ref(0)

  // 设置按钮的状态
  const setBtnStatus = () => {
    console.log('editStatus.value', editStatus.value);
    if (editStatus.value === 'add') {
      btnSaveShow.value = true
      btnCancelShow.value = true
      btnEditShow.value = false
      btnAuditShow.value = false
      btnSapShow.value = false
      btnCancelAuditShow.value = false
      btnDeleteShow.value = false
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
      readonly.value = false
    } else if (editStatus.value === 'view') {
      btnPdfView.value = true
      readonly.value = true
      btnSaveShow.value = false
      btnCancelShow.value = false
      btnEditShow.value = true
      btnSapShow.value = false
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
    } else if (editStatus.value === 'edit') {
      /// 修改状态下，只有删除和保存
      btnSaveShow.value = true
      btnCancelShow.value = true
      readonly.value = false
      btnEditShow.value = false
      btnDeleteShow.value = false
      btnAuditShow.value = false
      btnCancelAuditShow.value = false
      btnSapShow.value = false
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
      // startValue.value = 0
    }
  }

  provide('title', tileName)
  onMounted(() => {
    docentry.value = $route.query.primaryKey
    if (docentry.value) {
      loadDetail()
    }
  })
  // 点击上一步
  const backStep = () => {
    if (indexValue.value == 0) return
    indexValue.value = indexValue.value - 1
    active.value = indexValue.value
  }
  // 点击下一步
  const nextStep = () => {
    // 根据当前的不同的值进行不同的操作
    let isCorrect = handerNextStep(indexValue.value)
    if (isCorrect) {
      if (indexValue.value == 4) return
      indexValue.value = indexValue.value + 1
      active.value = indexValue.value
      startValue.value = indexValue.value
    }
  }
  // 判断当前数据是否录入完整是否能进行下一步
  const handerNextStep = (index) => {
    let isCorrect = true
    // 根据当前的值处理
    if (index == 0) {
      isCorrect = mainTableInfo()
    }
    // 处理商品是否已完成
    if (index == 1) {
      isCorrect = detailGoodsRef.value.commodityInfo()
    }
    if (index == 2) {
      isCorrect = handlerContactInfo()
    }
    //
    if (index == 3) {
      isCorrect = handlerCosting()
    }
    return isCorrect
  }

  // 处理主表的信息
  const mainTableInfo = () => {
    let isCorrect = Boolean
    let {
      employeeName,
      computedSaleType,
      orderMode,
      vendorName,
      signDate,
      currencyCode,
      outType,
      delivery,
      msd,
    } = formData.value
    // 取出主表中的信息
    let Arr = [
      // { text: '请选择业务员', value: employeeName },
      // { text: '请选择销售类型', value: computedSaleType },
      // { text: '请选择合同格式', value: orderMode },
      // { text: '请选择客户', value: vendorName },
      // { text: '请选择签约时间', value: signDate },
      // { text: '请选择币别', value: currencyCode },
      // { text: '请选择收款方式', value: outType },
      // { text: '请选择交提货方式', value: delivery },
      // {text: '请选择最迟交货日期',value: msd}
    ]
    for (let i = 0; i < Arr.length; i++) {
      if (!Arr[i].value) {
        Notify({ type: 'warning', message: Arr[i].text })
        isCorrect = false
        break
      }
    }
    return isCorrect
  }

  // 处理联系人信息等
  const handlerContactInfo = () => {
    let isCorrect = true
    // 判断当前里面的数据是否录入完整
    for (let i = 0; i < formData.value.contactItems; i++) {
      //判断里面的信息是否输入完整
      let {
        coName,
        addr,
        deptName,
        contact,
        phone,
        title,
        state,
        city,
        zipCode,
        email,
        fax,
        controlA,
      } = formData.value.contactItems[i]
      let label = controlA == 'B' ? '卖方' : '买方'
      let Arr = [
        // {
        //   text: `请输入${label}名称`,
        //   value: coName,
        // },
        // {
        //   text: `请输入${label}地址`,
        //   value: addr,
        // },
        // {
        //   text: `请输入${label}部门`,
        //   value: deptName,
        // },
        // {
        //   text: `请输入${label}联系人`,
        //   value: contact,
        // },
        // {
        //   text: `请输入${label}电话`,
        //   value: phone,
        // },
        // {
        //   text: `请输入${label}职务`,
        //   value: title,
        // },
        // {
        //   text: `请输入${label}省份`,
        //   value: state,
        // },
        // {
        //   text: `请输入${label}城市`,
        //   value: city,
        // },
        // {
        //   text: `请输入${label}邮政编码`,
        //   value: zipCode,
        // },
        // {
        //   text: `请输入${label}联系邮箱`,
        //   value: email,
        // },
        // {
        //   text: `请输入${label}传真`,
        //   value: fax,
        // },
      ]
      for (let i = 0; i < Arr.length; i++) {
        if (Arr[i].value) {
          Notify({ type: 'warning', message: Arr[i].text })
          isCorrect = false
          break
        }
      }
    }
    return isCorrect
  }

  // 处理成本分析
  const handlerCosting = () => {
    let isCorrect = true
    return isCorrect
  }

  //处理当前的状态信息
  const handlerState = (value) => {
    let { auditStatus } = Storage.get('enumList')
    let index = auditStatus.findIndex((item) => item.value == value)
    return index == -1 ? '未知状态' : auditStatus[index].label
  }

  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    console.log('formData.value.pkId', formData.value.pkId);
    let pkId = formData.value.pkId
    if (!pkId) {
      return 0
    }
    return 1
  }
  ///重新加载所有的数据
  const loadDetail = () => {
    getBankSlipInfo(docentry.value)
      .then((res) => {
        for (let key in res.data) {
          formData.value[key] = res.data[key]
        }
        setBtnStatus()
      })
      .catch((err) => {
        console.log('err', err)
        setBtnStatus()
      })
  }
  const handleUpdate = () => {
    let canEdit = getOrderCanEdit()
    if (canEdit) {
      editStatus.value = 'edit'
      tileName.value = getOrgNameAbbr() + '收汇水单领用编辑'
      setBtnStatus()
    }
  }

  //
  const checkSaveFormData = () => {
    // let temp = formData.value.employeeNo
    // if (!temp) {
    //   Notify({ type: 'warning', message: '业务员尚未录入!' })
    //   return 0
    // }
    // /// 往来单位
    // temp = formData.value.vendorNo
    // if (!temp) {
    //   Notify({ type: 'warning', message: '往来单位尚未录入!' })
    //   return 0
    // }
    // /// 币种
    // temp = formData.value.currencyCode
    // if (!temp) {
    //   Notify({ type: 'warning', message: '币种尚未录入!' })
    //   return 0
    // }
    // //贸易方式
    // temp = formData.value.tradType
    // if (!temp) {
    //   Notify({ type: 'warning', message: '贸易方式尚未录入!' })
    //   return 0
    // }
    // //合同类型
    // temp = formData.value.orderMode
    // if (!temp) {
    //   Notify({ type: 'warning', message: '合同类型尚未选择!' })
    //   return 0
    // }
    // ////销售类型
    // temp = formData.value.saleType
    // if (!temp) {
    //   Notify({ type: 'warning', message: '销售类型尚未选择!' })
    //   return 0
    // }
    // temp = formData.value.outType
    // if (!temp) {
    //   Notify({ type: 'warning', message: '收款方式尚未选择!' })
    //   return 0
    // }
    // temp = formData.value.delivery
    // if (!temp) {
    //   Notify({ type: 'warning', message: '尚未录入交(提)货方式、时间及地点!' })
    //   return 0
    // }
    // temp = formData.value.msd
    // if (!temp) {
    //   Notify({ type: 'warning', message: '最迟交货期尚未选择!' })
    //   return 0
    // }
    // ///明细必须有
    // if (!formData.value.items || formData.value.items.length == 0) {
    //   Notify({ type: 'warning', message: '尚未录入商品明细!' })
    //   return 0
    // }
    // // 对明细进行验证
    // for (let index = 0; index < formData.value.items.length; index++) {
    //   const itemPdt = formData.value.items[index]
    //   if (!itemPdt.pdtNo1) {
    //     Notify({
    //       type: 'warning',
    //       message: `第${index + 1}行明细尚未选择销售商品!`,
    //     })
    //     return 0
    //   }
    //   if (!itemPdt.quantity || Number(itemPdt.quantity) <= 0) {
    //     Notify({
    //       type: 'warning',
    //       message: `第${index + 1}行明细尚未录入数量!`,
    //     })
    //     return 0
    //   }
    //   if (!itemPdt.unitPrice || itemPdt.unitPrice < 0) {
    //     Notify({
    //       type: 'warning',
    //       message: `第${index + 1}行明细尚未录入单价!`,
    //     })
    //     return 0
    //   }
    //   if (!itemPdt.sapUnitRate || itemPdt.sapUnitRate <= 0) {
    //     Notify({
    //       type: 'warning',
    //       message: `第${index + 1}行明细的sap转换比为空!`,
    //     })
    //     return 0
    //   }
    //   formData.value.items[index].groupNo = (index + 1) * 10
    // }
    return 1
  }

  // 保存之前的操作
  const beforeDoSave = () => {
    let check = checkSaveFormData()
    if (!check) {
      return 0
    }
    return 1
  }

  const handleSave = () => {
    let check = beforeDoSave()
    if (!check) return
    save(formData.value)
    .then((res) => {
      doAfterSave(res)
      formData.value.saleType = formData.value.saleType + ''
      Notify({ type: 'success', message: '操作单据成功!' })
    })
    .catch((res) => {
      Notify({ type: 'danger', message: '操作单据失败!' + res.msg })
    })
  }

  // 保存之后的操作
  const doAfterSave = (res) => {
    if (res) {
      for (let key in formData.value) {
        formData.value[key] = res.data[key]
      }
      editStatus.value = 'view'
      loadDetail()
      Dialog.confirm({
        title: '保存成功!',
        message: '是否需要查阅收汇水单领用?',
        confirmButtonText: '是',
        cancelButtonText: '否',
      })
        .then(() => {
          indexValue.value = 0
          active.value = 0
          startValue.value = 0
        })
        .catch(() => {
          $router.go(-1)
        })
      return
    } else {
      Notify({ type: 'error', message: '保存收汇水单领用出错' })
    }
  }

  //实际的取消操作
  const doCancelOrder = () => {
    if (oldFormData.value.docEntry) {
      formData.value = oldFormData.value
      readonly.value = true
      editStatus.value = 'view'
      tileName.value = getOrgNameAbbr() + '收汇水单领用详情'
      setBtnStatus()
    } else {
      $router.go(-1)
    }
  }
  // 点击步骤条
  /**
   * 如果当前是新增或编辑模式下，有一个值，记录当前下一步的值，
   * 如果返回的小标比当前小或者等于，则可以返回，反之则不可
   */
  const clickStep = (e) => {
    if (btnCancelShow.value) {
      if (startValue.value > e || startValue.value == e) {
        indexValue.value = e
        active.value = e
      }
    } else {
      if (indexValue.value == e) return
      indexValue.value = e
      active.value = e
    }
  }

  defineExpose({
    btnCancelShow,
    btnEditShow,
    btnDeleteShow,
    btnAuditShow,
    btnCancelAuditShow,
    btnContractCancelShow,
    btnCancelContractCancelShow,
    terminationShow,
    cancelTerminationShow,
    btnPdfView,
    formData,
    indexValue,
    active,
    editStatus,
    doCancelOrder,
    handleUpdate,
    loadDetail,
  })
</script>

<style scoped lang="less">
  .detail {
    height: 100vh;
  }
  .tools-bar {
    display: flex;
    padding: 8px;
    background-color: #eff3f6;
    .tools-bar-button {
      flex: 1;
      & + .tools-bar-button {
        margin-left: 5px;
        margin-right: 5px;
      }
    }
  }
  .cacel-apply-textarea {
    :deep(textarea.van-field__control) {
      border: 1px solid #dfe6ec !important;
    }
  }
</style>
