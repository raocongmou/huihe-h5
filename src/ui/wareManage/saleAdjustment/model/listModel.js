import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '销售调价单查询'
  path = '/wareManage/saleAdjustment/detail'
  primaryKey = 'rpaNo'
  objNo = 'rpaNo'
  formConfigs = (instance) => {
    return [
      {
        label: '平台公司',
        prop: 'orgCoNo',
        type: 'select',
        columns: Storage.get('orgCoList'),
        customFieldName: {
          value: 'orgNo',
          text: 'orgName',
        },
      },
      {
        prop: 'orgName1',
        label: '销售公司',
      },
      {
        prop: 'orgName',
        label: '业务部门',
      },
      {
        prop: 'employeeName',
        label: '业务员',
      },
      {
        prop: 'vendorName',
        label: '客户名称',
      },
      {
        prop: 'sapVendorNo',
        label: 'SAP客户编码',
      },
      {
        prop: 'empName',
        label: '制单人',
      },
      {
        prop: 'rpaNo',
        label: '销售调价单号',
      },
      {
        prop: 'adjustType',
        label: '调价类型',
        type: 'select',
        columns: [
          { value: '0', label: '价格调增' },
          { value: '1', label: '价格调减' },
        ],
      },
      {
        prop: 'rpaRemark',
        label: '调价原因',
      },
      {
        prop: 'auditStatus',
        label: '审批状态',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      // {
      //   prop: 'wareLocName',
      //   label: '仓库名称',
      // },
      // {
      //   prop: 'oriSapVouNo',
      //   label: 'SAP销售订单',
      // },
      // {
      //   prop: 'sapvouno',
      //   label: 'SAP交货单',
      // },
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
      label: '销售公司',
      prop: 'orgName1',
      type: 'content',
    },
    {
      label: '客户名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: 'SAP客户编码',
      prop: 'sapVendorNo',
      type: 'content',
    },
    {
      label: '销售调价单号',
      prop: 'rpaNo',
      type: 'content',
    },
    {
      label: '调价类型',
      prop: 'adjustType',
      type: 'content',
    },
    {
      label: '调价原因',
      prop: 'rpaRemark',
      type: 'content',
    },
    // {
    //   label: '仓库名称',
    //   prop: 'wareLocName',
    //   type: 'content',
    // },
    // {
    //   label: '原SAP销售订单',
    //   prop: 'oriSapSaleOrderNo',
    //   type: 'content',
    // },
    // {
    //   label: '原SAP交货单',
    //   prop: 'oriSapCkdOrderNo',
    //   type: 'content',
    // },
    {
      //
      label: '调后单价',
      prop: 'price',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '申请调整数量',
      prop: 'quantity',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '申请调整金额',
      prop: 'amount',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '实际调整金额',
      prop: 'amount1',
      type: 'content',
      setDictionary(item, prop) {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '制单日期',
      prop: 'rpaDate',
      type: 'content',
    },
    {
      label: '业务员',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
