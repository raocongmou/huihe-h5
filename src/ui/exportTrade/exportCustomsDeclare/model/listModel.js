import { moneyFormat, dateFormat } from '@/utils/format'

class ListModel {
  title = '出口报关单查询'
  path = '/exportTrade/exportCustomsDeclare/detail'
  primaryKey = 'entry_Id'
  formConfigs = (instance) => {
    return [
      {
        label: '出口报关单',
        prop: 'entry_Id',
      },
      {
        label: '出口发票',
        prop: 'invoiceNo',
      },
    ]
  }
  lists = [
    {
      prop: 'invoiceNo',
      prop1: '',
      prop2: 'matchFlag1',
      type: 'header',
      setDictionaryClass: (item, prop) => {
        if (item === '一致') {
          return ' audit-bgc-blue'
        } else if (item === '有差异') {
          return ' audit-bgc-red'
        } else {
          return ' audit-bgc-black'
        }
      },
    },
    {
      label: '出口日期',
      prop: 'ieDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: '报关状态',
      prop: 'docStatusNameC',
      type: 'content',
    },
    {
      label: '报关单号',
      prop: 'entry_Id',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyName',
      type: 'content',
    },
    {
      label: '金额',
      prop: 'amount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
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
