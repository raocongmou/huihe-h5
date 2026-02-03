import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '国内销售合同查询'
  path = '/internalSale/inlandsale/detail'
  primaryKey = 'docEntry'
  objNo = 'isNo'
  flag4NameList = [
    { label: '双签', value: 1 },
    { label: '非双签', value: 0 },
  ]
  formConfigs = (instance) => {
    return [
      {
        label: '销售合同号',
        prop: 'isNo',
      },
      {
        label: '客户名称',
        prop: 'vendorName',
      },
      {
        label: '签约日期',
        prop: 'signDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.signDateRange = [start, end]
          form.startSignDate = start
          form.endSignDate = end
        },
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        label: 'SAP销售订单号',
        prop: 'sapOrderNo',
      },
      {
        label: '部门',
        prop: 'orgName',
      },
      {
        label: '业务员',
        prop: 'employeeName',
      },
      {
        label: '版本号',
        prop: 'docVersion',
      },
      {
        label: '合同状态',
        prop: 'isStatus',
        type: 'select',
        columns: Storage.get('enumList').orderStatus,
      },
      {
        label: '是否双签',
        prop: 'flag4',
        type: 'select',
        columns: this.flag4NameList,
      },
      {
        label: '销售类型',
        prop: 'saleType',
        type: 'select',
        columns: Storage.get('enumList').contractType3,
      },
    ]
  }
  lists = [
    {
      prop: 'isNo',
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
      label: '签约日期',
      prop: 'signDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && dateFormat(item[prop], 'yyyy-MM-dd')
      },
    },
    {
      label: '客户名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtNameC',
      type: 'content',
    },
    {
      label: '销售金额',
      prop: 'amount',
      // prop: 'totalIsValue',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '销售数量',
      prop: 'mxQuantity',
      // prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '销售单价',
      prop: 'unitPrice',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '合同状态',
      prop: 'isStatus',
      type: 'content',
      setDictionary: (item, prop) => {
        return (
          item[prop] &&
          Storage.get('enumList').orderStatus.filter(
            (iten) => iten.value == item[prop]
          )[0].label
        )
      },
    },
    {
      label: '制单日期',
      prop: 'isDate',
      type: 'content',
    },
    {
      label: '是否双签',
      prop: 'flag4Name',
      type: 'content',
    },
    // {
    //   label: '销售类型',
    //   prop: 'saleType',
    //   type: 'content',
    //   setDictionary: (item, prop) => {
    //     return (
    //       item[prop] &&
    //       Storage.get('enumList').contractType3.filter(
    //         (iten) => iten.value == item[prop]
    //       )[0].label
    //     )
    //   },
    // },
    {
      label: '业务员',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
