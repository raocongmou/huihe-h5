import { moneyFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class ListModel {
  title = '付款单-费用查询'
  path = '/fundManagement/costPayment/detail'
  primaryKey = 'docEntry'
  objNo = 'payNo'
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
        prop: 'payNo',
        label: '付款单',
      },
      {
        prop: 'rcvCoName',
        label: '收款单位',
      },
      {
        prop: 'payType',
        label: '付款类型',
        type: 'select',
        columns: [
          { value: '到票支付', label: '到票支付' },
          { value: '预付款', label: '预付款' },
          { value: '前期发票支付', label: '前期发票支付' },
        ],
      },
      {
        prop: 'payMode',
        label: '付款方式',
        type: 'select',
        columns: [
          { value: '电汇', label: '电汇' },
          { value: '承兑', label: '承兑' },
          { value: '电汇/承兑', label: '电汇/承兑' },
        ],
      },
      {
        prop: 'ncStatus',
        label: '支付状态',
        type: 'select',
        columns: [
          { value: 0, label: '未支付' },
          { value: 1, label: '已支付' },
          { value: 2, label: '部分支付' },
        ],
      },
      {
        prop: 'accPayDateRange',
        label: '付款日期',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.accPayDateRange = [start, end]
          form.startAccPayDate = start
          form.endAccPayDate = end
        },
      },
      // {
      //   prop: 'sapType',
      //   label: 'SAP接口状态',
      // },
      {
        prop: 'auditStatu',
        label: '审批状态',
        isLink: true,
        readonly: true,
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
    ]
  }
  lists = [
    {
      prop: 'payNo',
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
      label: '收款单位',
      prop: 'rcvCoName',
      type: 'content',
    },
    {
      label: '付款类型',
      prop: 'payType',
      type: 'content',
    },
    {
      label: '支付状态',
      prop: 'ncStatus',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '付款日期',
      prop: 'accPayDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      },
    },
    {
      label: '应付金额',
      prop: 'dueAmount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '制单人',
      prop1: '',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
