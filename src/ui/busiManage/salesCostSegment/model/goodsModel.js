import Storage from '@/utils/storage'

class GoodsModel {
  formConfigs = [
    {
      prop: 'lineNum',
      label: '行号',
    },
    {
      prop: 'docVersionStr',
      label: '版本',
    },
    {
      prop: 'pdtNo1',
      label: '商品编号',
    },
    {
      prop: 'pdtName',
      label: '商品名称',
    },
    {
      prop: 'sapUnit',
      label: 'SAP计量单位',
    },
    {
      prop: 'sapPrice',
      label: '销售交割成本CNY',
    },
  ]
}

export default new GoodsModel()
