import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'orgCoNo',
      label: '平台公司',
      columns: Storage.get('orgCoList'),
      type: 'select',
      customFieldName: {
        value: 'orgNo',
        text: 'orgName',
      },
    },
    {
      prop: 'auditStatus',
      label: '审批状态',
      columns: Storage.get('enumList').auditStatus,
      type: 'select',
    },
    {
      prop: 'docNum',
      label: '销售交割成本编号',
    },
    {
      prop: 'docDate',
      label: '销售交割成本日期',
    },
    {
      prop: 'docTitle',
      label: '销售交割成本名称',
    },
    {
      prop: 'docVersion',
      label: '版本',
    },
    {
      prop: 'empName',
      label: '导入人',
    },
  ]
}

export default new MainModel()
