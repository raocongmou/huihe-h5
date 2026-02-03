import { dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '销售成本交割单查询'
  path = '/busiManage/salesCostSegment/detail'
  primaryKey = 'docEntry'
  formConfigs = (instance) => {
    return [
      {
        prop: 'orgCoNo',
        label: '平台公司',
        type: 'select',
        columns: Storage.get('orgCoList'),
      },
      {
        prop: 'auditStatus',
        label: '审批状态',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        label: '销售交割成本编号',
        prop: 'docNum',
      },
      {
        label: '交割日期', // 主表
        prop: 'docDate',
      },
      {
        label: '创建时间', // 主表
        prop: 'createTime',
      },
      {
        label: '导入人', // 主表
        prop: 'empName',
      },
      {
        label: '商品编码', // 从表
        prop: 'pdtNo1',
      },
      {
        label: '商品名称', // 从表
        prop: 'pdtName',
      },
      {
        label: 'SAP计量单位',
        prop: 'sapUnit',
      },
      {
        label: '销售交割成本CNY',
        prop: 'sapPrice',
      },
      {
        label: '版本', // 从表
        prop: 'docVersionStr',
      },
    ]
  }
  lists = [
    {
      prop: 'docNum',
      prop1: 'docVersion',
      prop2: 'auditStatus',
      type: 'header',
      formatter: 'number',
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
      label: '商品编码',
      prop: 'pdtNo1',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: 'SAP计量单位',
      prop: 'sapUnit',
      type: 'content',
    },
    {
      label: '销售交割成本CNY',
      prop: 'sapPrice',
      type: 'content',
    },
    {
      label: '交割日期',
      prop: 'docDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      },
    },
    {
      label: '导入人',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
