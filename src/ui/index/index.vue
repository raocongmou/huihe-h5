<template>
  <div class="page-wrap" style="background-color: #eff3f6">
    <NavBar :showLeft="false" @updatePlatform="showMenu" />
    <div class="container">
      <div class="banner_img">
        <van-image
          width="100%"
          height="100%"
          :src="`../images/banner_11.png`"
        />
      </div>
      <div class="menu-item">
        <div v-for="item in dataList" :key="item.id" class="menu-class">
          <h3>{{ item.name }}</h3>
          <div class="menu-item-class">
            <div class="menu-item-class-div">
              <div
                class="table-list-box"
                v-for="child in item.children"
                :key="child.name"
                @click="handleClick(JSON.stringify(child))"
              >
                <img :src="child.imgUrl" />
                <p>{{ child.name }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <van-action-sheet
      v-model:show="show"
      :actions="actions"
      :click-overlay="onOver"
      @select="onSelectOrgCo"
      description="请选择平台公司"
      :close-on-click-overlay="overlay"
    />
  </div>
</template>

<script setup>
  import { Notify } from 'vant'
  import { ref, reactive, provide } from 'vue'
  import { useRouter } from 'vue-router'
  import Storage from '@/utils/storage'
  import {
    getDefaultOrgCoNo,
    setDefaultOrgCoNo,
    setDefaultOrgCoName,
    setOrgNameAbbr,
  } from '@/utils/user.setting'
  import { listOrg } from '@/api/newProject/erp.org'
  import {
    updateUserDefaultInfo,
    userMenuList,
    enumList,
  } from '@/api/newProject/user'
  import { useStore } from 'vuex'

  const store = useStore()
  let overlay = ref(false)
  let show = ref(false)
  let actions = reactive([])
  let tableList = [
    {
      name: '主数据',
      show: true,
      children: [
        {
          name: '商品资料管理',
          url: '/masterData/productManage/list',
          imgUrl: '../images/menu0623_119.png',
          moduleNo: 'SM_M2_SPZL',
          show: true,
        },
        {
          name: '海关编码资料',
          url: '/masterData/hsCode/list',
          imgUrl: '../images/hs_code.png',
          moduleNo: 'SM_M2_SPZL',
          show: true,
        },
        {
          name: '客户档案申请',
          url: '/masterData/custManageApply/list',
          imgUrl: '../images/khdasq.png',
          moduleNo: 'SM_M2_WLDW_Mng',
          show: true,
        },
        {
          name: '客户档案查询',
          url: '/masterData/custManageQuery/list',
          imgUrl: '../images/khdacx.png',
          moduleNo: 'SM_M2_WLDW_Mng',
          show: true,
        },
        {
          name: '供应商档案申请',
          url: '/masterData/supplierFileApply/list',
          imgUrl: '../images/gysdasq.png',
          moduleNo: 'SM_M2_WLDW_Mng',
          show: true,
        },
        {
          name: '供应商档案查询',
          url: '/masterData/supplierFileQuery/list',
          imgUrl: '../images/gysdacx.png',
          moduleNo: 'SM_M2_WLDW_Mng',
          show: true,
        },
      ],
    },
    // {
    //   name: '基础数据',
    //   show: true,
    //   children: [
    //     {
    //       name: '银行资料',
    //       url: '/basicData/bankInfo/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '币种与汇率',
    //       url: '/basicData/currencyCode/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '业务基础数据',
    //       url: '/basicData/businessData/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '样品管理',
    //       url: '/basicData/sampleManage/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '合同条款管理',
    //       url: '/basicData/contractTerms/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '国家与省市',
    //       url: '/basicData/areaSetting/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //     {
    //       name: '港口设置',
    //       url: '/basicData/portSetting/list',
    //       imgUrl: '../images/menu0623_119.png',
    //       moduleNo: 'SM_M2_SPZL',
    //       show: true,
    //     },
    //   ],
    // },
    {
      name: '采购管理',
      show: true,
      children: [
        {
          name: '采购申请',
          url: '/internalTrade/purchaseApply/list',
          imgUrl: '../images/purchase_apply.png',
          moduleNo: 'IE_M2_PurchaseOrder',
          show: true,
        },
        {
          name: '采购申请(安全经费)',
          url: '/internalTrade/purchaseApplySafeFee/list',
          imgUrl: '../images/cgsq.png',
          moduleNo: 'IE_M2_PurchaseOrder',
          show: true,
        },
        {
          name: '采购合同',
          url: '/internalTrade/purchase/list',
          imgUrl: '../images/menu0623_33.png',
          moduleNo: 'IE_M2_PurchaseOrder',
          show: true,
        },
        {
          name: '采购退货单',
          url: '/internalTrade/purchaseReturn/list',
          imgUrl: '../images/purchase_return.png',
          moduleNo: 'IE_M2_PurchaseOrder',
          show: true,
        },
        {
          name: '采购调价单',
          url: '/internalTrade/purchaseAdjustPrice/list',
          imgUrl: '../images/purchase_adjust_price.png',
          moduleNo: 'IE_M2_PurchaseOrder',
          show: true,
        },
        {
          name: '采购发票(pc端还未完成)',
          url: '/internalTrade/purchaseInvoice/list',
          imgUrl: '../images/menu0623_47.png',
          moduleNo: 'IE_M2_PurchInvoice_E',
          show: true,
        },
      ],
    },
    {
      name: '国内销售',
      show: true,
      children: [
        {
          name: '战略合作协议',
          url: '/internalSale/strategicCooperatAgree/list',
          imgUrl: '../images/strategic_cooperat_agree.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          name: '国内销售合同',
          url: '/internalSale/inlandsale/list',
          imgUrl: '../images/menu0623_11.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          name: '国内销售开票(pc端还未完成)',
          url: '/internalSale/inlandsaleVat/list',
          imgUrl: '../images/menu0623_17.png',
          moduleNo: 'IE_M2_Import_ISInv_E',
          show: true,
        },
      ],
    },
    {
      name: '出口销售',
      show: true,
      children: [
        {
          name: '出口合同',
          url: '/exportTrade/exportContract/list',
          imgUrl: '../images/menu0623_65.png',
          moduleNo: 'IE_M2_Contractsis_E',
          show: true,
        },
        {
          name: '出口单证',
          url: '/exportTrade/exportDocuments/list',
          imgUrl: '../images/menu0623_69.png',
          moduleNo: 'IE_M2_Documents',
          show: true,
        },
        {
          name: '出口信用证',
          url: '/exportTrade/exportLetterCredit/list',
          imgUrl: '../images/menu0623_83.png',
          moduleNo: 'IE_M2_LCDoc_List_E',
          show: true,
        },
        {
          name: '出口报关单',
          url: '/exportTrade/exportCustomsDeclare/list',
          imgUrl: '../images/menu0623_71.png',
          moduleNo: 'IE_M2_DEC_Mng',
          show: true,
        },
        {
          name: '出口单证回填',
          url: '/exportTrade/exportDocumentBackfill/list',
          imgUrl: '../images/ckdzht.png',
          moduleNo: 'IE_M2_DEC_Mng',
          show: true,
        },
        {
          name: '出口锁汇',
          url: '/exportTrade/exportLockCurrency/list',
          imgUrl: '../images/export_lock_currency.png',
          moduleNo: 'IE_M2_DEC_Mng',
          show: true,
        },
        {
          name: '出口出库单',
          url: '/exportTrade/warehouseOut/list',
          imgUrl: '../images/warehouse_out.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
      ],
    },
    {
      name: '转口销售',
      show: true,
      children: [
        {
          name: '转口销售合同',
          url: '/transitTrade/transitSales/list',
          imgUrl: '../images/menu0623_67.png',
          moduleNo: 'IE_M2_ContractsisZ_E',
          show: true,
        },
        {
          name: '转口单证',
          url: '/transitTrade/transitDocuments/list',
          imgUrl: '../images/menu0623_69.png',
          moduleNo: 'IE_M2_ContractsisZ_E',
          show: true,
        },
        {
          name: '转口单证回填',
          url: '/transitTrade/transitDocumentBackfill/list',
          imgUrl: '../images/ckdzht.png',
          moduleNo: 'IE_M2_ContractsisZ_E',
          show: true,
        },
      ],
    },
    {
      name: '库存管理',
      show: true,
      children: [
        {
          name: '采购入库单',
          url: '/wareManage/warehouseEntry/list',
          imgUrl: '../images/menu0623_49.png',
          moduleNo: 'IM_M2_JCHECKIN_E1',
          show: true,
        },
        {
          name: '销售出库单',
          url: '/wareManage/warehouseOut/list',
          imgUrl: '../images/menu0623_13.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
        {
          name: '销售调价单',
          url: '/wareManage/saleAdjustment/list',
          imgUrl: '../images/sale_adjustment.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
        {
          name: '销售退调单',
          url: '/wareManage/wareOutReturns/list',
          imgUrl: '../images/ware_out_returns.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
        {
          name: '库存账查询',
          url: '/wareManage/inventoryAccountQuery/list',
          imgUrl: '../images/inventory_account_query.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
        {
          name: '仓库设置',
          url: '/wareManage/warehouseSetup/list',
          imgUrl: '../images/warehouse_setup.png',
          moduleNo: 'IM_M2_JCHECKOUT_E1',
          show: true,
        },
      ],
    },
    {
      name: '业务管理',
      show: true,
      children: [
        {
          name: '授信额度申请(pc端还未完成)',
          url: '/busiManage/creditLimitApply/list',
          imgUrl: '../images/menu0623_123.png',
          moduleNo: 'IE_M2_QuotaApply',
          show: true,
        },
        {
          name: '销售成本交割',
          url: '/busiManage/salesCostSegment/list',
          imgUrl: '../images/sales_cost_segment.png',
          moduleNo: 'IE_M2_QuotaApply',
          show: true,
        },
      ],
    },
    {
      name: '财务管理',
      show: true,
      children: [
        {
          name: '付款单-费用',
          url: '/fundManagement/costPayment/list',
          imgUrl: '../images/fkd-fy.png',
          moduleNo: 'IE_M2_Payroll_E',
          show: true,
        },
        {
          name: '付款单-货款',
          url: '/fundManagement/payment/list',
          imgUrl: '../images/menu0623_35.png',
          moduleNo: 'IE_M2_Payroll_E',
          show: true,
        },
        {
          name: '收款领用',
          url: '/fundManagement/receiptBillManage/list',
          imgUrl: '../images/menu0623_101.png',
          moduleNo: 'IM_M2_Accept_Regst_G',
          show: true,
        },
        {
          name: '收汇水单领用',
          url: '/fundManagement/bankBillManage/list',
          imgUrl: '../images/menu0623_103.png',
          moduleNo: 'IE_M2_settlement_G',
          show: true,
        },
        {
          name: '应付预付台账',
          url: '/fundManagement/accountsPayablePrepaidLedger/list',
          imgUrl: '../images/accounts_payable_prepaid_ledger.png',
          moduleNo: 'IE_M2_settlement_G',
          show: true,
        },
        {
          name: '应付款结算单',
          url: '/fundManagement/accPaySettleState/list',
          imgUrl: '../images/acc_pay_settle_state.png',
          moduleNo: 'IE_M2_settlement_G',
          show: true,
        },
      ],
    },
    {
      id: '2',
      name: '产品授权',
      show: true,
      children: [
        {
          id: 20,
          name: '产品立项登记',
          path: 'productLicensing',
          url: '/productLicensing/productProjectRegist/list',
          imgUrl: '../images/product_project_regist.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 21,
          name: '产品试验登记',
          path: 'productLicensing',
          url: '/productLicensing/productTestRegist/list',
          imgUrl: '../images/product_test_regist.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 22,
          name: '下证产品登录',
          path: 'productLicensing',
          url: '/productLicensing/productLoginForCertific/list',
          imgUrl: '../images/product_login_for_certific.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 23,
          name: '试验单位',
          path: 'productLicensing',
          url: '/productLicensing/testingUnit/list',
          imgUrl: '../images/testing_unit.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 24,
          name: '登记公司',
          path: 'productLicensing',
          url: '/productLicensing/registCompany/list',
          imgUrl: '../images/regist_company.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 25,
          name: '产品试验汇总表',
          path: 'productLicensing',
          url: '/productLicensing/productTestSumTable/list',
          imgUrl: '../images/product_test_sum_table.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
        {
          id: 25,
          name: '产品立项汇总表',
          path: 'productLicensing',
          url: '/productLicensing/productProSumTable/list',
          imgUrl: '../images/product_pro_sum_table.png',
          moduleNo: 'IE_M2_Import_Sale_E',
          show: true,
        },
      ],
    },
  ]
  let dataList = ref([])
  const router = useRouter()

  // 初始化
  const init = () => {
    dataList.value = Storage.get('menuList') || [...tableList]
  }
  init()

  // 初始化获取当前公司下列表
  const settingDefaultOrgCoNo = async () => {
    const defaultOrgCoNo = getDefaultOrgCoNo()
    if (defaultOrgCoNo && defaultOrgCoNo !== undefined && defaultOrgCoNo !== '')
      return
    let orgActionList = Storage.get('orgCoList')

    if (!orgActionList || orgActionList.length === 0) {
      const respData = await listOrg()
      orgActionList = respData.data.orgDots
      Storage.set('orgCoList', orgActionList)
    }
    for (var i = 0; i < orgActionList.length; i++) {
      var orgActionShow = { name: '', orgCoNo: '' }
      orgActionShow.name = orgActionList[i].orgName
      orgActionShow.orgCoNo = orgActionList[i].orgNo
      actions[i] = orgActionShow
    }
    show.value = true
  }
  settingDefaultOrgCoNo()

  // 选择公司
  const onSelectOrgCo = (item) => {
    let orgAbbrName = ''
    Storage.get('orgCoList').forEach((iten) => {
      console.log(iten, item)
      if (iten.orgNo === item.orgCoNo) {
        orgAbbrName = iten.orgAbbrName
      }
    })
    show.value = false
    setDefaultOrgCoNo(item.orgCoNo)
    setDefaultOrgCoName(item.name)
    setOrgNameAbbr(orgAbbrName)
    updateUserDefaultInfo({ orgCoNo: item.orgCoNo, orgName: item.name })
      .then((res) => {
        Notify({
          type: 'success',
          message: `平台公司切换为${item.name}`,
        })
        getUserMenuList()
        store.dispatch('user/getUserInfos')
      })
      .catch((err) => {})
  }

  // 获取用户可用的菜单
  const getUserMenuList = () => {
    userMenuList()
      .then((res) => {
        showMenu(res.data)
        getEnumList()
      })
      .catch((err) => {})
  }

  const showMenu = (data) => {
    dataList.value = []
    tableList.forEach((item, index, arr) => {
      let { id, name, show, children } = item
      let obj = { id, name, show, children: [] }
      children.forEach((child) => {
        let i = data.findIndex((res) => res.moduleNo == child.path)
        if (i !== -1) {
          obj.children.push({
            id: child.id,
            name: child.name,
            path: child.path,
            url: child.url,
            imgUrl: child.imgUrl,
            moduleNo: child.moduleNo,
            show: true,
          })
        }
      })
      if (obj.children.length > 0) {
        // 如果data中没有出库单，则加一下
        let index = data.findIndex((res) => res.moduleNo == 'warehsOut')
        if (index === -1) {
          if (obj.name === '国内销售管理') {
            obj.children.push({
              id: 22,
              name: '出库单',
              url: '/warehouseOut/list',
              path: 'warehsOut',
              imgUrl: '../image/ckd.png',
              moduleNo: 'IM_M2_JCHECKOUT_E1',
              show: true,
            })
          }
        }
        dataList.value.push(obj)
      }
    })
    dataList.value = tableList
    Storage.set('menuList', dataList.value)
  }
  //
  const handleClick = (child) => {
    console.log('child', child)

    try {
      const { path, moduleNo, url } = JSON.parse(child)
      const orgCoNo = getDefaultOrgCoNo()
      router.push(url)
    } catch (error) {
      Notify({
        type: 'warning',
        message: error || '内部错误',
      })
    }
  }
  //获取类型(货币，销售类型等)
  const getEnumList = () => {
    enumList()
      .then((res) => {
        Storage.set('enumList', res.data)
      })
      .catch((err) => {})
  }

  provide('title', '原药购销系统')
</script>

<style scoped lang="less">
  .container {
    background-color: #eff3f6;
    position: absolute;
    top: 46px;
    width: 100%;
    height: calc(100% - 46px);
    overflow: auto;
    .menu-item {
      .menu-class {
        flex-direction: column;
        padding: 0 0 0 0;
        .menu-item-class {
          margin: 8px;
          padding: 10px;
          background-color: #ffffff;
          border-radius: 5px;
          .menu-item-class-div {
            display: flex;
            flex-direction: row;
            width: calc(100vw - 40px);
            flex-wrap: wrap;
            .table-list-box {
              margin-top: 5px;
              width: 25%;
              text-align: center;
              img {
                width: 30px;
                height: 30px;
              }
              p {
                font-size: 11px;
                color: #000000;
                font-family: 'Microsoft YaHei';
              }
            }
          }
          h3 {
            font-size: 15px;
            margin-left: 1px;
            font-weight: 500;
            color: #555555;
            font-family: 'Microsoft YaHei';
          }
        }
      }
    }
  }
  .banner_img {
    padding: 10px 8px;
    background-color: #0160a4;
  }
  h3 {
    font-size: 15px;
    padding-left: 15px;
    font-weight: 800;
    color: #000000;
    font-family: 'Microsoft YaHei';
  }
  ::v-deep {
    .van-grid-item__content--center {
      background-color: rgb(255, 255, 255);
    }
    .van-grid-item {
      border: 1px solid #eee;
    }
    .van-grid {
      margin-top: 0px;
    }
    .van-cell__title {
      color: #000;
      font-size: 16px;
    }
    .van-hairline--top-bottom {
      margin: 5px;
    }
  }
  :deep(.van-action-sheet__item) {
    color: #05143d !important;
  }
</style>
