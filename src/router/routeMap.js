const routeMap = [
  {
    path: '/404',
    component: () => import('@/ui/errorPage/404'),
  },
  {
    path: '/502',
    component: () => import('@/ui/errorPage/502'),
  },
  {
    path: '/login',
    component: () => import('@/ui/login/index.vue'),
    meta: {
      name: '登录',
    },
  },
  {
    path: '/index',
    component: () => import('@/ui/index/index.vue'),
    meta: {
      name: '首页',
    },
  },
  { path: '/', redirect: '/index' },
  // 主数据
  {
    path: '/masterData/productManage/list',
    component: () => import('@/ui/masterData/productManage/list.vue'),
    meta: { name: '商品资料管理' },
  },
  {
    path: '/masterData/productManage/detail',
    component: () => import('@/ui/masterData/productManage/detail.vue'),
    meta: { name: '商品资料管理详情' },
  },
  {
    path: '/masterData/hsCode/list',
    component: () => import('@/ui/masterData/hsCode/list.vue'),
    meta: { name: '海关编码资料' },
  },
  {
    path: '/masterData/custManageApply/list',
    component: () => import('@/ui/masterData/custManageApply/list.vue'),
    meta: { name: '客户档案申请' },
  },
  {
    path: '/masterData/custManageApply/detail',
    component: () => import('@/ui/masterData/custManageApply/detail.vue'),
    meta: { name: '客户档案申请详情' },
  },
  {
    path: '/masterData/custManageQuery/list',
    component: () => import('@/ui/masterData/custManageQuery/list.vue'),
    meta: { name: '客户档案查询' },
  },
  {
    path: '/masterData/custManageQuery/detail',
    component: () => import('@/ui/masterData/custManageQuery/detail.vue'),
    meta: { name: '客户档案查询详情' },
  },
  {
    path: '/masterData/supplierFileApply/list',
    component: () => import('@/ui/masterData/supplierFileApply/list.vue'),
    meta: { name: '供应商档案申请' },
  },
  {
    path: '/masterData/supplierFileApply/detail',
    component: () => import('@/ui/masterData/supplierFileApply/detail.vue'),
    meta: { name: '供应商档案申请详情' },
  },
  {
    path: '/masterData/supplierFileQuery/list',
    component: () => import('@/ui/masterData/supplierFileQuery/list.vue'),
    meta: { name: '供应商档案查询' },
  },
  {
    path: '/masterData/supplierFileQuery/detail',
    component: () => import('@/ui/masterData/supplierFileQuery/detail.vue'),
    meta: { name: '供应商档案查询详情' },
  },
  // 基础数据
  {
    path: '/basicData/bankInfo/list',
    component: () => import('@/ui/basicData/bankInfo/list.vue'),
    meta: { name: '银行资料' },
  },
  // 采购管理
  {
    path: '/internalTrade/purchaseApply/list',
    component: () => import('@/ui/internalTrade/purchaseApply/list.vue'),
    meta: { name: '采购申请' },
  },
  {
    path: '/internalTrade/purchaseApply/detail',
    component: () => import('@/ui/internalTrade/purchaseApply/detail.vue'),
    meta: { name: '采购申请详情' },
  },
  {
    path: '/internalTrade/purchaseApplySafeFee/list',
    component: () => import('@/ui/internalTrade/purchaseApplySafeFee/list.vue'),
    meta: { name: '采购申请(安全经费)' },
  },
  {
    path: '/internalTrade/purchaseApplySafeFee/detail',
    component: () =>
      import('@/ui/internalTrade/purchaseApplySafeFee/detail.vue'),
    meta: { name: '采购申请(安全经费)详情' },
  },
  {
    path: '/internalTrade/purchase/list',
    component: () => import('@/ui/internalTrade/purchase/list.vue'),
    meta: { name: '采购合同' },
  },
  {
    path: '/internalTrade/purchase/detail',
    component: () => import('@/ui/internalTrade/purchase/detail.vue'),
    meta: { name: '采购合同详情' },
  },
  {
    path: '/internalTrade/purchaseReturn/list',
    component: () => import('@/ui/internalTrade/purchaseReturn/list.vue'),
    meta: { name: '采购退货单' },
  },
  {
    path: '/internalTrade/purchaseReturn/detail',
    component: () => import('@/ui/internalTrade/purchaseReturn/detail.vue'),
    meta: { name: '采购退货单详情' },
  },
  {
    path: '/internalTrade/purchaseAdjustPrice/list',
    component: () => import('@/ui/internalTrade/purchaseAdjustPrice/list.vue'),
    meta: { name: '采购调价单' },
  },
  {
    path: '/internalTrade/purchaseAdjustPrice/detail',
    component: () =>
      import('@/ui/internalTrade/purchaseAdjustPrice/detail.vue'),
    meta: { name: '采购调价单详情' },
  },
  {
    path: '/internalTrade/purchaseInvoice/list',
    component: () => import('@/ui/internalTrade/purchaseInvoice/list.vue'),
    meta: { name: '采购发票' },
  },
  {
    path: '/internalTrade/purchaseInvoice/detail',
    component: () => import('@/ui/internalTrade/purchaseInvoice/detail.vue'),
    meta: { name: '采购发票详情' },
  },
  // 国内销售
  {
    path: '/internalSale/strategicCooperatAgree/list',
    component: () =>
      import('@/ui/internalSale/strategicCooperatAgree/list.vue'),
    meta: { name: '战略合作协议' },
  },
  {
    path: '/internalSale/strategicCooperatAgree/detail',
    component: () =>
      import('@/ui/internalSale/strategicCooperatAgree/detail.vue'),
    meta: {
      name: '战略合作协议详情',
    },
  },
  {
    path: '/internalSale/inlandsale/list',
    component: () => import('@/ui/internalSale/inlandsale/list.vue'),
    meta: { name: '销售合同' },
  },
  {
    path: '/internalSale/inlandsale/detail',
    component: () => import('@/ui/internalSale/inlandsale/detail.vue'),
    meta: {
      name: '销售合同详情',
    },
  },
  {
    path: '/internalSale/inlandsaleVat/list',
    component: () => import('@/ui/internalSale/inlandsaleVat/list.vue'),
    meta: { name: '国内销售开票' },
  },
  {
    path: '/domesticTrade/inlandsaleVat/detail',
    component: () => import('@/ui/internalSale/inlandsaleVat/detail.vue'),
    meta: { name: '国内销售开票详情' },
  },
  // 出口销售
  {
    path: '/exportTrade/exportContract/list',
    component: () => import('@/ui/exportTrade/exportContract/list.vue'),
    meta: { name: '出口合同' },
  },
  {
    path: '/exportTrade/exportContract/detail',
    component: () => import('@/ui/exportTrade/exportContract/detail.vue'),
    meta: { name: '出口合同详情' },
  },
  {
    path: '/exportTrade/exportDocuments/list',
    component: () => import('@/ui/exportTrade/exportDocuments/list.vue'),
    meta: { name: '出口单证' },
  },
  {
    path: '/exportTrade/exportDocuments/detail',
    component: () => import('@/ui/exportTrade/exportDocuments/detail.vue'),
    meta: { name: '出口单证详情' },
  },
  {
    path: '/exportTrade/exportLetterCredit/list',
    component: () => import('@/ui/exportTrade/exportLetterCredit/list.vue'),
    meta: { name: '出口信用证' },
  },
  {
    path: '/exportTrade/exportLetterCredit/detail',
    component: () => import('@/ui/exportTrade/exportLetterCredit/detail.vue'),
    meta: { name: '出口信用证详情' },
  },
  {
    path: '/exportTrade/exportCustomsDeclare/list',
    component: () => import('@/ui/exportTrade/exportCustomsDeclare/list.vue'),
    meta: { name: '出口报关单' },
  },
  {
    path: '/exportTrade/exportCustomsDeclare/detail',
    component: () => import('@/ui/exportTrade/exportCustomsDeclare/detail.vue'),
    meta: { name: '出口报关单详情' },
  },
  {
    path: '/exportTrade/exportDocumentBackfill/list',
    component: () => import('@/ui/exportTrade/exportDocumentBackfill/list.vue'),
    meta: { name: '出口单证回填' },
  },
  {
    path: '/exportTrade/exportDocumentBackfill/detail',
    component: () =>
      import('@/ui/exportTrade/exportDocumentBackfill/detail.vue'),
    meta: { name: '出口单证回填详情' },
  },
  {
    path: '/exportTrade/exportLockCurrency/list',
    component: () => import('@/ui/exportTrade/exportLockCurrency/list.vue'),
    meta: { name: '出口锁汇' },
  },
  {
    path: '/exportTrade/exportLockCurrency/detail',
    component: () => import('@/ui/exportTrade/exportLockCurrency/detail.vue'),
    meta: { name: '出口锁汇详情' },
  },
  {
    path: '/exportTrade/warehouseOut/list',
    component: () => import('@/ui/exportTrade/warehouseOut/list.vue'),
    meta: { name: '出库单' },
  },
  {
    path: '/exportTrade/warehouseOut/detail',
    component: () => import('@/ui/exportTrade/warehouseOut/detail.vue'),
    meta: { name: '出库单详情' },
  },
  // 转口销售
  {
    path: '/transitTrade/transitSales/list',
    component: () => import('@/ui/transitTrade/transitSales/list.vue'),
    meta: { name: '转口销售合同' },
  },
  {
    path: '/transitTrade/transitSales/detail',
    component: () => import('@/ui/transitTrade/transitSales/detail.vue'),
    meta: { name: '转口销售合同详情' },
  },
  {
    path: '/transitTrade/transitDocuments/list',
    component: () => import('@/ui/transitTrade/transitDocuments/list.vue'),
    meta: { name: '转口单证' },
  },
  {
    path: '/transitTrade/transitDocuments/detail',
    component: () => import('@/ui/transitTrade/transitDocuments/detail.vue'),
    meta: { name: '转口单证详情' },
  },
  {
    path: '/transitTrade/transitDocumentBackfill/list',
    component: () =>
      import('@/ui/transitTrade/transitDocumentBackfill/list.vue'),
    meta: { name: '转口单证回填' },
  },
  {
    path: '/transitTrade/transitDocumentBackfill/detail',
    component: () =>
      import('@/ui/transitTrade/transitDocumentBackfill/detail.vue'),
    meta: { name: '转口单证回填详情' },
  },
  // 库存管理
  {
    path: '/wareManage/warehouseEntry/list',
    component: () => import('@/ui/wareManage/warehouseEntry/list.vue'),
    meta: { name: '采购入库单' },
  },
  {
    path: '/wareManage/warehouseEntry/detail',
    component: () => import('@/ui/wareManage/warehouseEntry/detail.vue'),
    meta: { name: '采购入库单详情' },
  },
  {
    path: '/wareManage/warehouseOut/list',
    component: () => import('@/ui/wareManage/warehouseOut/list.vue'),
    meta: { name: '销售出库单' },
  },
  {
    path: '/wareManage/warehouseOut/detail',
    component: () => import('@/ui/wareManage/warehouseOut/detail.vue'),
    meta: { name: '销售出库单详情' },
  },
  {
    path: '/wareManage/saleAdjustment/list',
    component: () => import('@/ui/wareManage/saleAdjustment/list.vue'),
    meta: { name: '销售调价单' },
  },
  {
    path: '/wareManage/saleAdjustment/detail',
    component: () => import('@/ui/wareManage/saleAdjustment/detail.vue'),
    meta: { name: '销售调价单详情' },
  },
  {
    path: '/wareManage/wareOutReturns/list',
    component: () => import('@/ui/wareManage/wareOutReturns/list.vue'),
    meta: { name: '销售退调单' },
  },
  {
    path: '/wareManage/wareOutReturns/detail',
    component: () => import('@/ui/wareManage/wareOutReturns/detail.vue'),
    meta: { name: '销售退调单详情' },
  },
  {
    path: '/wareManage/inventoryAccountQuery/list',
    component: () => import('@/ui/wareManage/inventoryAccountQuery/list.vue'),
    meta: { name: '库存账查询' },
  },
  {
    path: '/wareManage/warehouseSetup/list',
    component: () => import('@/ui/wareManage/warehouseSetup/list.vue'),
    meta: { name: '仓库设置' },
  },
  {
    path: '/wareManage/warehouseSetup/detail',
    component: () => import('@/ui/wareManage/warehouseSetup/detail.vue'),
    meta: { name: '仓库设置详情' },
  },
  // 业务管理
  {
    path: '/busiManage/creditLimitApply/list',
    component: () => import('@/ui/busiManage/creditLimitApply/list.vue'),
    meta: { name: '授信额度申请' },
  },
  {
    path: '/busiManage/creditLimitApply/detail',
    component: () => import('@/ui/busiManage/creditLimitApply/detail.vue'),
    meta: { name: '授信额度申请详情' },
  },
  {
    path: '/busiManage/salesCostSegment/list',
    component: () => import('@/ui/busiManage/salesCostSegment/list.vue'),
    meta: { name: '销售成本交割' },
  },
  {
    path: '/busiManage/salesCostSegment/detail',
    component: () => import('@/ui/busiManage/salesCostSegment/detail.vue'),
    meta: { name: '销售成本交割详情' },
  },
  // 财务管理
  {
    path: '/fundManagement/costPayment/list',
    component: () => import('@/ui/fundManagement/costPayment/list.vue'),
    meta: { name: '付款单-费用' },
  },
  {
    path: '/fundManagement/costPayment/detail',
    component: () => import('@/ui/fundManagement/costPayment/detail.vue'),
    meta: { name: '付款单-费用详情' },
  },
  {
    path: '/fundManagement/payment/list',
    component: () => import('@/ui/fundManagement/payment/list.vue'),
    meta: { name: '付款单-货款' },
  },
  {
    path: '/fundManagement/payment/detail',
    component: () => import('@/ui/fundManagement/payment/detail.vue'),
    meta: { name: '付款单-货款详情' },
  },
  {
    path: '/fundManagement/receiptBillManage/list',
    component: () => import('@/ui/fundManagement/receiptBillManage/list.vue'),
    meta: { name: '收款领用' },
  },
  {
    path: '/fundManagement/receiptBillManage/detail',
    component: () => import('@/ui/fundManagement/receiptBillManage/detail.vue'),
    meta: { name: '收款领用详情' },
  },
  {
    path: '/fundManagement/bankBillManage/list',
    component: () => import('@/ui/fundManagement/bankBillManage/list.vue'),
    meta: { name: '收汇水单领用' },
  },
  {
    path: '/fundManagement/bankBillManage/detail',
    component: () => import('@/ui/fundManagement/bankBillManage/detail.vue'),
    meta: { name: '收汇水单领用详情' },
  },
  {
    path: '/fundManagement/accountsPayablePrepaidLedger/list',
    component: () =>
      import('@/ui/fundManagement/accountsPayablePrepaidLedger/list.vue'),
    meta: { name: '应付预付台账' },
  },
  {
    path: '/fundManagement/accountsPayablePrepaidLedger/detail',
    component: () =>
      import('@/ui/fundManagement/accountsPayablePrepaidLedger/detail.vue'),
    meta: { name: '应付预付台账详情' },
  },
  {
    path: '/fundManagement/accPaySettleState/list',
    component: () => import('@/ui/fundManagement/accPaySettleState/list.vue'),
    meta: { name: '应付款结算单' },
  },
  {
    path: '/fundManagement/accPaySettleState/detail',
    component: () => import('@/ui/fundManagement/accPaySettleState/detail.vue'),
    meta: { name: '应付款结算单详情' },
  },
  // 产品授权
  {
    path: '/productLicensing/productProjectRegist/list',
    component: () =>
      import('@/ui/productLicensing/productProjectRegist/list.vue'),
    meta: { name: '产品立项登记' },
  },
  {
    path: '/productLicensing/productProjectRegist/detail',
    component: () =>
      import('@/ui/productLicensing/productProjectRegist/detail.vue'),
    meta: { name: '产品立项登记详情' },
  },
  {
    path: '/productLicensing/productTestRegist/list',
    component: () => import('@/ui/productLicensing/productTestRegist/list.vue'),
    meta: { name: '产品试验登记' },
  },
  {
    path: '/productLicensing/productTestRegist/detail',
    component: () =>
      import('@/ui/productLicensing/productTestRegist/detail.vue'),
    meta: { name: '产品试验登记详情' },
  },
  {
    path: '/productLicensing/productLoginForCertific/list',
    component: () =>
      import('@/ui/productLicensing/productLoginForCertific/list.vue'),
    meta: { name: '下证产品登录' },
  },
  {
    path: '/productLicensing/productLoginForCertific/detail',
    component: () =>
      import('@/ui/productLicensing/productLoginForCertific/detail.vue'),
    meta: { name: '下证产品登录详情' },
  },
  {
    path: '/productLicensing/testingUnit/list',
    component: () => import('@/ui/productLicensing/testingUnit/list.vue'),
    meta: { name: '试验单位' },
  },
  {
    path: '/productLicensing/testingUnit/detail',
    component: () => import('@/ui/productLicensing/testingUnit/detail.vue'),
    meta: { name: '试验单位详情' },
  },
  {
    path: '/productLicensing/registCompany/list',
    component: () => import('@/ui/productLicensing/registCompany/list.vue'),
    meta: { name: '登记公司' },
  },
  {
    path: '/productLicensing/registCompany/detail',
    component: () => import('@/ui/productLicensing/registCompany/detail.vue'),
    meta: { name: '登记公司详情' },
  },
  {
    path: '/productLicensing/productTestSumTable/list',
    component: () =>
      import('@/ui/productLicensing/productTestSumTable/list.vue'),
    meta: { name: '产品试验汇总表' },
  },
  {
    path: '/productLicensing/productProSumTable/list',
    component: () =>
      import('@/ui/productLicensing/productProSumTable/list.vue'),
    meta: { name: '产品立项汇总表' },
  },
  {
    path: '/pdf',
    component: () => import('@/ui/pdf/index.vue'),
    meta: { name: '文件预览' },
  },
  {
    path: '/pdforder',
    component: () => import('@/ui/pdforder/index.vue'),
    meta: { name: '合同模板预览' },
  },
  // 中信保接口
  // {
  //   path: '/sinosure/quotaBalance',
  //   component: () => import('../views/sinosure/quotaBalance'),
  //   meta: { name: '中信保接口限额余额查询' },
  // },
]

export default routeMap
