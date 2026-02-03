import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '战略合作协议查询'
  path = '/internalSale/strategicCooperatAgree/detail'
  primaryKey = 'docEntry'
  objNo = 'docNum'
  formConfigs = (instance) => {
    return [
      {
        label: '销售合同号',  
        prop: 'docNum',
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
        prop: 'flag4Name',
        type: 'select',
        columns: [
          { label: '双签', value: 1 },
          { label: '非双签', value: 0 },
        ],
      },
    ]
  }
  lists = [
    {
      prop: 'docNum',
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
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: '客户名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '合同金额',
      prop: 'totalIsValue',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '销售数量',
      prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '合同状态',
      prop: 'isStatus',
      type: 'content',
      setDictionary: (item, prop) => {
        return Storage.get('enumList').orderStatus.filter((iten) => iten.value == item[prop])[0].label
      }
    },
    {
      label: '制单日期',
      prop: 'docDateRange',
      type: 'content',
    },
    {
      label: '销售类型',
      prop: 'saleType',
      type: 'content',
      setDictionary: (item, prop) => {
        return Storage.get('enumList').contractType3.filter((iten) => iten.value == item[prop])[0].label
      }
    },
    {
      label: '业务员',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
