import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '客户档案查询'
  path = '/masterData/custManageQuery/detail'
  primaryKey = 'vendorNo'
  objNo = 'vendorNo'
  formConfigs = (instance) => {
    return [
      {
        label: '单据号',
        prop: 'orderNo',
      },
      {
        label: 'SAP编号',
        prop: 'sapOrderNo',
      },
      {
        label: '公司名称',
        prop: 'vendorName',
      },
      {
        label: '状态',
        prop: 'contrlbName',
        type: 'select',
        columns: [
          { value: '作废', label: '作废' },
          { value: '启用', label: '启用' },
        ],
        confirm: (form, column, instance) => {
          form.contrlbName = column.value
          instance.exposed.showPicker.value = false
        }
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
      label: '客户名称',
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
      label: '客户组',
      prop: 'vndcstName',
      type: 'content',
    },
    {
      label: 'SAP编码',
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
