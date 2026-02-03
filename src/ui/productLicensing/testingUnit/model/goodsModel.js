import Storage from '@/utils/storage'

class GoodsModel {
  formConfigs = [
    {
      prop: 'employeeNo',
      label: '承担人',
    },
    {
      prop: 'refno3',
      label: '承担人电话',
    },
    {
      prop: 'prodName',
      label: '项目',
    },
  ]
}

export default new GoodsModel()
