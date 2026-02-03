import Storage from '@/utils/storage'

class ModificationRecordModel {
  formConfigs = [
    {
      prop: 'impDate',
      label: '修改日期',
    },
    {
      prop: 'filedesc',
      label: '修改内容',
    },
    {
      prop: 'empName',
      label: '操作人',
    },
  ]
}

export default new ModificationRecordModel()
