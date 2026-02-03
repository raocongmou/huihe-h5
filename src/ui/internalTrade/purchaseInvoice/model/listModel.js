import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '采购发票查询'
  path = '/internalTrade/purchaseInvoice/detail'
  primaryKey = 'poInvoiceNo'
  formConfigs = (instance) => {
    return [
      {
        label: '采购发票号', 
        prop: 'poInvoiceNo',
      },
      // {
      //   label: '审批状态',
      //   prop: 'auditStatus',
      //   type: 'select',
      //   columns: Storage.get('enumList').auditStatus,
      // },
      // {
      //   label: '签约日期',
      //   prop: 'signDateRange',
      //   type: 'dateRange',
      //   confirm: (form, start, end, instance) => {
      //     form.signDateRange = [start, end]
      //     form.startPoDate = start
      //     form.endPoDate = end
      //   },
      // },
    ]
  }
  lists = [
    {
      prop: 'poInvoiceNo',
      prop1: '',
      prop2: 'conform',
      type: 'header',
      setDictionaryClass: (item) => {
        if (item === 'N') {
          return ' '
        } else if (item === 'UN') {
          return ' '
        } else if (item === 'Y') {
          return ' '
        } else {
          return ' '
        }
      },
      setDictionary: (prop) => {
        return filterDict(prop, 'auditStatus')
      },
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: '单价',
      prop: 'unitPrice',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '数量',
      prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '无税金额',
      prop: 'subSumValue',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '税额',
      prop: 'taxAmount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '价税合计',
      prop: 'totalAmount',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    // {
    //   label: '签约日期',
    //   prop: 'signDate',
    //   type: 'content',
    //   setDictionary: (item, prop) => {
    //     return dateFormat(item[prop], 'yyyy-MM-dd HH:mm:ss')
    //   }
    // },
    {
      label: '制单人',
      prop1: '',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
