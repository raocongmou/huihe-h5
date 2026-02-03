import { moneyFormat, dateFormat } from '@/utils/format'

class ListModel {
  title = '出口锁汇查询'
  path = '/exportTrade/exportLockCurrency/detail'
  primaryKey = 'docEntry'
  formConfigs = (instance) => {
    return [
      {
        label: '出口发票',
        prop: 'invoiceNo',
      },
      {
        label: '国家/地区',
        prop: 'country',
      },
      {
        label: '商品名称',
        prop: 'pdtname',
      },
      {
        label: '客户经理',
        prop: 'employeeName',
      },
      {
        label: '付款方式',
        prop: 'payTerm',
      },
    ]
  }
  lists = [
    {
      prop: 'invoiceNo',
      prop1: '',
      prop2: 'contrlb',
      type: 'header',
      setDictionaryClass: (item, prop) => {
        if (item === '√') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-back'
        }
      },
    },
    {
      label: '贸易方式',
      prop: 'orderType',
      type: 'content',
    },
    {
      label: '国家/地区',
      prop: 'countryNamec',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtname',
      type: 'content',
    },
    {
      label: '发票金额',
      prop: 'totalprice',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '付款方式',
      prop: 'payTerm',
      type: 'content',
    },
    {
      label: '客户经理',
      prop1: '',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
