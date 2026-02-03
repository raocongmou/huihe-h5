import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '客户档案申请查询'
  path = '/masterData/custManageApply/detail'
  primaryKey = 'docno'
  objNo = 'docno'
  objId = 'docEntry'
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
      },
    ]
  }
  lists = [
    {
      prop: 'docno',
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
      label: '申请人',
      prop: 'empName',
      type: 'content',
    },
    {
      label: 'SAP编码',
      prop: 'sapVendorNo',
      type: 'content',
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
