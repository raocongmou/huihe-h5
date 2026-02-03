import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '国内销售开票查询'
  path = '/internalSale/inlandsaleVat/detail'
  primaryKey = 'isInvoiceNo'
  formConfigs = (instance) => {
    return [
      {
        label: '销售发票号', 
        prop: 'isInvoiceNo',
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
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
      prop: 'isInvoiceNo',
      prop1: '',
      prop2: 'auditStatus',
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
      label: '增值税发票号',
      prop: 'isInvoiceNo1',
      type: 'content',
    },
    {
      label: '发票日期',
      prop: 'invoiceDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd HH:mm:ss')
      }
    },
    {
      label: '发票类型',
      prop: 'invoiceType',
      type: 'content',
    },
    {
      label: '红字发票',
      prop: 'contrlC',
      type: 'content',
    },
    {
      label: '客户名称',
      prop: 'coNameE',
      type: 'content',
    },
    {
      label: '开票单位',
      prop: 'vendorName1',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: '单价',
      prop: 'unitCostNt',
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
    {
      label: '业务员',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
