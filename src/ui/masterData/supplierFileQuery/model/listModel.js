import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '供应商档案查询'
  path = '/masterData/supplierFileQuery/detail'
  primaryKey = 'vendorNo'
  objNo = 'vendorNo'
  formConfigs = (instance) => {
    return [
      {
        prop: 'vendorName',
        label: '供应商名称',
      },
      {
        prop: 'orderNo',
        label: '申请单号',
      },
      {
        prop: 'sapOrderNo',
        label: 'SAP供应商编码',
      },
      {
        prop: 'contrlbName',
        label: '状态',
        type: 'select',
        columns: [
          { value: '作废', label: '作废' },
          { value: '启用', label: '启用' },
        ],
      },
    ]
  }
  lists = [
    {
      prop: 'vendorNo',
      prop1: '',
      prop2: 'contrlbName',
      type: 'header',
      setDictionaryClass: (item) => {
        if (item === '作废') {
          return ' audit-bgc-red'
        } else {
          return ' audit-bgc-blue'
        } 
      },
    },
    {
      label: '供应商名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '申请日期',
      prop: 'applyDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd HH:mm:ss')
      }
    },
    {
      label: '账户组',
      prop: 'gradeName',
      type: 'content',
    },
    {
      label: 'SAP供应商编码',
      prop: 'sapVendorNo',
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
