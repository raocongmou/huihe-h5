import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'poNo',
      label: '单据号',
    },
    {
      prop: 'refNo',
      label: '产品一般资料登记',
    },
    {
      prop: 'orgCoNo',
      label: '平台公司',
      columns: Storage.get('orgCoList'),
      customFieldName: {
        value: 'orgNo',
        text: 'orgName',
      },
    },
    {
      prop: 'postatus',
      label: '执行状态',
      type: 'select',
      columns: Storage.get('enumList').orderStatus,
    },
    {
      prop: 'orgName',
      label: '部门',
    },
    {
      prop: 'empName',
      label: '录入人',
    },
    {
      prop: 'poDate',
      label: '录入日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'remark',
      label: '备注',
    },
  ]
}

export default new MainModel()
