import { moneyFormat, dateFormat } from '@/utils/format'

class ListModel {
  title = '出口信用证查询'
  path = '/exportTrade/exportLetterCredit/detail'
  primaryKey = 'creditNo'
  formConfigs = (instance) => {
    return [
      {
        label: '出口信用证',
        prop: 'creditNo',
      },
    ]
  }
  lists = [
    {
      prop: 'creditNo',
      prop1: '',
      prop2: 'statusFlag1',
      type: 'header',
      setDictionaryClass: (item, prop) => {
        if (item === '已经送出') {
          return ' audit-bgc-blue'
        } else if (item === '未送出') {
          return ' audit-bgc-red'
        } else {
          return ' audit-bgc-black'
        }
      },
    },
    {
      label: '客户名称',
      prop: 'coNamee',
      type: 'content',
    },
    // {
    //   label: '出口定单号',
    //   prop: 'orderNo',
    //   type: 'content',
    // },
    // {
    //   label: '出口发票号',
    //   prop: 'invoiceNo',
    //   type: 'content',
    // },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    // {
    //   label: '平台公司',
    //   prop: 'orgCoNoName',
    //   type: 'content',
    // },
    {
      label: '开证金额',
      prop: 'lcamount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    // {
    //   label: '开证金额(USD)',
    //   prop: 'lcamountUsd',
    //   type: 'content',
    //   setDictionary: (item, prop) => {
    //     return moneyFormat(item[prop])
    //   }
    // },
    {
      label: '有效日期',
      prop: 'expDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: '信用证所有者',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
