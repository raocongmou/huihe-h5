import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '采购退货单查询'
  path = '/internalTrade/purchaseReturn/detail'
  primaryKey = 'rpaNo'
  objNo = 'rpaNo'
  formConfigs = (instance) => {
    return [
      {
        label: '平台公司',
        prop: 'platformCompany',
        type: 'select',
        columns: Storage.get('orgCoList'),
        customFieldName: {
          value: 'orgNo',
          text: 'orgName',
        },
      },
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
        // prop: 'rpaNo',
        prop: 'purchaseReturnOrderNo',
        label: '采购退货单号',
      },
      {
        prop: 'reasonsReturn',
        label: '退货原因',
      },
      {
        prop: 'productNo',
        label: '商品编码',
      },
      {
        prop: 'modeTrade',
        label: '贸易方式',
        type: 'select',
        columns: [
          { value: '2', label: '内贸' },
          { value: '1', label: '出口' },
          { value: '9', label: '转口' },
        ],
      },
      {
        prop: 'auditStatus',
        label: '审批状态',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        prop: 'sapPurchaseOrderNo',
        label: 'sap采购订单',
      },
      {
        prop: 'sapMaterialDocumentNo',
        label: 'sap物料凭证号',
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
    //   prop: 'originalWarehousingWarehouse',
    //   type: 'content',
    // },
    {
      label: '制单日期',
      prop: 'documentDate',
      type: 'content',
    },
    // {
    //   label: '采购退货单号',
    //   prop: 'purchaseReturnOrderNo',
    //   type: 'content',
    // },
    {
      label: '退货原因',
      prop: 'reasonsReturn',
      type: 'content',
    },
    {
      label: '商品编码',
      prop: 'productNo',
      type: 'content',
    },
    // {
    //   label: '贸易方式',
    //   prop: 'modeTrade',
    //   type: 'content',
    // },
    // {
    //   label: '商品编码',
    //   prop: 'productNo',
    //   type: 'content',
    // },
    // {
    //   label: 'sap采购订单',
    //   prop: 'oriSapPurchaseOrder',
    //   type: 'content',
    // },
    // {
    //   label: 'SAP物料凭证号',
    //   prop: 'oriSapMaterialDocumentNo',
    //   type: 'content',
    // },
    {
      label: '商品名称',
      prop: 'productName',
      type: 'content',
    },
    {
      label: '申请退货数量',
      prop: 'returnQuantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '申请退货单价',
      prop: 'refundPriceReq',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '申请退货金额',
      prop: 'returnAmount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '原入库单号',
      prop: 'oriWarehousingOrderNo',
      type: 'content',
    },
    {
      label: '备注',
      prop: 'remark',
      type: 'content',
    },
    {
      label: '采购员',
      prop1: 'purchasingDept',
      prop2: 'purchaser',
      type: 'footer',
    },
  ]
}

export default new ListModel()
