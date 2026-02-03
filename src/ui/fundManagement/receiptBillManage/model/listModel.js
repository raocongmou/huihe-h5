import { moneyFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '收款领用查询'
  path = '/fundManagement/receiptBillManage/detail'
  primaryKey = 'docEntry'
  objNo = 'raNo'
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
        label: '收款单号',
        prop: 'raNo',
      },
      {
        label: '付款单位',
        prop: 'paymentCo',
      },
      {
        label: '付款方式',
        prop: 'payMode',
        type: 'select',
        columns: [
          { value: '电汇', label: '电汇' },
          { value: '银行承兑汇票', label: '银行承兑汇票' },
        ],
      },
    ]
  }
  lists = [
    {
      prop: 'raNo',
      prop1: '',
      prop2: 'comform',
      type: 'header',
      setDictionaryClass: (item, prop) => {
        if (item === 'Y') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-red'
        }
      },
      setDictionary: (prop) => {
        return [
          { value: 'Y', label: '已确认' },
          { value: 'N', label: '未确认' },
        ].find((item) => item.value === prop)?.label
      },
    },
    {
      label: '付款单位',
      prop: 'paymentCo',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '收款金额(原币)',
      prop: 'amntFeeSum',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '收款金额(本位币)',
      prop: 'amntFeeASum',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '领用金额',
      prop: 'amount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '未领余额',
      prop: 'amountYe',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '制单日期',
      prop: 'issueDate',
      type: 'content',
    },
    {
      label: '制单人',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
