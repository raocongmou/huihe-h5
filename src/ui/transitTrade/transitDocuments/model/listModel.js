import Storage from '@/utils/storage'
import { moneyFormat } from "@/utils/format"
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '转口单证查询'
  primaryKey = 'docEntry'
  path = '/transitTrade/transitDocuments/detail'
  objNo = 'invoiceNo'
  formConfigs = () => {
    return [
      {
        label: '出口发票号',
        prop: 'invoiceNo',
      },
      {
        label: '审批状态',
        prop: 'auditStatuName',
        isLink: true,
        readonly: true,
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
        columnsFieldNames: {
          text: 'label',
          value: 'value',
        },
        confirm: (form, column, instance) => {
          form.auditStatu = column.value
          form.auditStatuName = column.label
          instance.exposed.showPicker.value = false
        },
      },
    ]
  }
  invoiceTypeList = [
    { value: 1, label: '议付' },
    { value: 2, label: '报关' },
    { value: 3, label: '议付+报关' },
  ]
  lists = [
    {
      prop: 'invoiceNo',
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
      label: '报关单号',
      prop: 'refnotitle3',
      type: 'content',
    },
    {
      label: '补录标识',
      prop: 'blflag',
      type: 'content',
    },
    {
      label: '制作日期',
      prop: 'invoiceDate',
      type: 'content',
    },
    {
      label: '客户名称',
      prop: 'coNameE',
      type: 'content',
    },
    {
      label: '发票类型',
      prop: 'invoiceType',
      type: 'content',
      setDictionary: (item, prop) => {
        return this.invoiceTypeList.filter(invoiceType => invoiceType.value == item[prop])[0].label
      }
    },
    {
      label: '出库状态',
      prop: 'cktype',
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
      label: '已出库数量',
      prop: 'imqtty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '未出库数量',
      prop: 'noimqtty',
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