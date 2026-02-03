import { moneyFormat, dateFormat } from '@/utils/format'

class ListModel {
  title = '出口单证回填查询'
  path = '/exportTrade/exportDocumentBackfill/detail'
  primaryKey = 'docEntry'
  formConfigs = (instance) => {
    return [
      {
        label: '出口发票',
        prop: 'invoiceNo',
      },
      {
        label: '回填状态',
        prop: 'contrlb',
        type: 'select',
        columns: [
          { value: 'Y', label: '是' },
          { value: 'N', label: '否' },
        ],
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
      label: '发票类型',
      prop: 'invoiceTypeName',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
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
      label: '美元金额',
      prop: 'totalpricea',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '原币折人民币汇率',
      prop: 'exchangerate',
      type: 'content',
    },
    {
      label: '预计收汇日期',
      prop: 'jhDate1',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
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
