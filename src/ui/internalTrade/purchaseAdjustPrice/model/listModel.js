import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '采购退货单查询'
  path = '/internalTrade/purchaseAdjustPrice/detail'
  primaryKey = 'rpaNo'
  objNo = 'pkid'
  formConfigs = (instance) => {
    return [
      {
        prop: 'purchasingDept',
        label: '采购部门',
      },
      {
        prop: 'purchaser',
        label: '采购员',
      },
      {
        prop: 'documentPreparer',
        label: '制单人',
      },
      {
        prop: 'vendorName',
        label: '供应商名称',
      },
      {
        prop: 'sapVendorNo',
        label: 'SAP供应商编码',
      },
      {
        prop: 'warehouseName',
        label: '仓库名称',
      },
      {
        prop: 'documentDateRange',
        label: '制单日期',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.documentDateRange = [start, end]
          form.startDocumentDate = start
          form.endDocumentDate = end
        },
      },
      {
        prop: 'purchaseReturnOrderNo',
        label: '采购调价单号',
      },
      {
        prop: 'reasonsAdjustPrice',
        label: '调价原因',
      },
      {
        prop: 'productNo',
        label: '商品编码',
      },
      {
        prop: 'modeTrade',
        label: '贸易方式',
      },
      {
        prop: 'auditStatus',
        label: '审批状态',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        prop: 'sapPurchaseOrderNo',
        label: 'SAP采购订单(入)',
      },
      {
        prop: 'sapMaterialDocumentNo',
        label: 'SAP物料凭证号(入)',
      },
      {
        prop: 'hOriSapVouNo',
        label: 'SAP采购订单(退)',
      },
      {
        prop: 'hzsapvouno',
        label: 'SAP物料凭证号(退)',
      },
      {
        prop: 'oriWarehousingOrderNo',
        label: '原入库单号',
      },
      {
        prop: 'remark',
        label: '备注',
      },
    ]
  }
  lists = [
    {
      prop: 'rpaNo',
      prop1: '',
      prop2: 'auditStatus',
      type: 'header',
      setDictionaryClass: (item) => {
        if (item === 'N') {
          return ' audit-bgc-red'
        } else if (item === 'UN') {
          return ' audit-bgc-red'
        } else if (item === 'Y') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-red'
        }
      },
      setDictionary: (prop) => {
        return filterDict(prop, 'auditStatus')
      },
    },
    {
      label: '制单人',
      prop: 'documentPreparer',
      type: 'content',
    },
    {
      label: '供应商名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: 'SAP供应商编码',
      prop: 'sapVendorNo',
      type: 'content',
    },
    // {
    //   label: '仓库名称',
    //   prop: 'warehouseName',
    //   type: 'content',
    // },
    {
      label: '制单日期',
      prop: 'documentDate',
      type: 'content',
    },
    {
      label: '采购调价单号',
      prop: 'purchaseReturnOrderNo',
      type: 'content',
    },
    {
      label: '调价原因',
      prop: 'reasonsAdjustPrice',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'productName',
      type: 'content',
    },
    {
      label: '商品编码',
      prop: 'productNo',
      type: 'content',
    },
    {
      label: '调前单价',
      prop: 'oriPurchaseUnitPrice',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '调后单价',
      prop: 'adjustPrice',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '申请调价数量',
      prop: 'oriReceivedNo',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '申请调价金额',
      prop: 'adjustAmount',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      }
    },
    // {
    //   label: '贸易方式',
    //   prop: 'modeTrade',
    //   type: 'content',
    //   columns: [
    //     { value: '2', label: '内贸' },
    //   ]
    // },
    // {
    //   label: 'sap采购订单',
    //   prop: 'oriSapPurchaseOrder',
    //   type: 'content',
    // },
    // {
    //   label: 'sap物料凭证号',
    //   prop: 'oriSapMaterialDocumentNo',
    //   type: 'content',
    // },
    // {
    //   label: 'sap采购订单',
    //   prop: 'oriSapPurchaseOrder',
    //   type: 'content',
    // },
    // {
    //   label: 'sap物料凭证号',
    //   prop: 'oriSapMaterialDocumentNo',
    //   type: 'content',
    // },
    // {
    //   label: '备注',
    //   prop: 'remark',
    //   type: 'content',
    // },
    {
      label: '采购员',
      prop1: 'purchasingDept',
      prop2: 'purchaser',
      type: 'footer',
    },
  ]
} 

export default new ListModel()
