import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '采购合同查询'
  path = '/internalTrade/purchase/detail'
  primaryKey = 'docEntry'
  objNo = 'poNo'
  formConfigs = (instance) => {
    return [
      {
        label: '采购合同号', 
        prop: 'poNo',
      },
      {
        label: '供应商名称',
        prop: 'vendorName',
      },
      {
        label: '制单人',
        prop: 'empName',
      },
      {
        label: '结算方式',
        prop: 'payMode',
      },
      {
        label: '合同类型',
        prop: 'orderMode',
        type: 'select',
        columns: [
          { value: '格式合同', label: '格式合同' },
          { value: '非格式合同', label: '非格式合同' },
        ],
      },
      {
        label: '部门',
        prop: 'orgName',
      },
      {
        label: '采购员',
        prop: 'employeeName',
      },
      {
        label: '是否双签',
        prop: 'flag4',
        type: 'select',
        columns: [
          { value: 1, label: '双签' },
          { value: 0, label: '非双签' },
        ],
      },
      {
        label: '商品名称',
        prop: 'prodName',
      },
      {
        label: '商品编码',
        prop: 'pdtNo1',
      },
      {
        label: '制单日期',
        prop: 'poDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.poDateRange = [start, end]
          form.startPoDate = start
          form.endPoDate = end
        },
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        label: '入库状态',
        prop: 'rkFlagName',
        type: 'select',
        columns: [
          { value: '全部入库', label: '全部入库' },
          { value: '未入库', label: '未入库' },
          { value: '部分入库', label: '部分入库' },
        ],
      },
      {
        label: '合同执行状态',
        prop: 'poStatusName',
        type: 'select',
        columns: Storage.get('enumList').orderStatus,
      },
      {
        label: '签约日期',
        prop: 'signDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.signDateRange = [start, end]
          form.startPoDate = start
          form.endPoDate = end
        },
      },
    ]
  }
  lists = [
    {
      prop: 'poNo',
      prop1: 'docVersion',
      prop2: 'auditStatus',
      type: 'header',
      formatter: 'number',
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
      label: '供应商',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '是否双签',
      prop: 'flag4Name',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'prodName',
      type: 'content',
    },
    {
      label: '商品编码',
      prop: 'pdtNo1',
      type: 'content',
    },
    {
      label: '制单日期',
      prop: 'poDate',
      type: 'content',
    },
    {
      label: '入库状态',
      prop: 'rkFlagName',
      type: 'content',
    },
    {
      label: '合同执行状态',
      prop: 'poStatusName',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '合同总额',
      prop: 'totalPoValue',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '采购单价',
      prop: 'unitStdCost',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop], 4)
      }
    },
    {
      label: '采购数量',
      prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop], 3)
      }
    },
    {
      label: '采购金额',
      prop: 'subSumValue',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '已入库数量',
      prop: 'rkSl',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '未入库数量',
      prop: 'wrkSl',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '入库占用数量',
      prop: 'rkSl1',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: 'SAP已入库数量',
      prop: 'sapRkQty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '签约日期',
      prop: 'signDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd HH:mm:ss')
      }
    },
    // {
    //   label: 'SAP采购定单号',
    //   prop: 'sapOrderNo',
    //   type: 'content',
    // },
    // {
    //   label: '制单人',
    //   prop: 'empName',
    //   type: 'content',
    // },
    {
      label: '采购员',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
