class ListModel {
  title = '商品资料管理查询'
  path = '/masterData/productManage/detail'
  primaryKey = 'pdtId'
  lists = [
    {
      prop: 'pdtNameC',
      prop1: '',
      prop2: '',
      type: 'header',
    },
    {
      label: '商品编号',
      prop: 'pdtNo1',
      type: 'content',
    },
    {
      label: '品名(英文)',
      prop: 'pdtNameE',
      type: 'content',
    },
    {
      label: '规格',
      prop: 'specificationC',
      type: 'content',
    },
    {
      label: 'SAP计量单位',
      prop: 'sapunit',
      type: 'content',
    },
    {
      label: '销售单位',
      prop: 'uOM',
      type: 'content',
    },
    {
      label: '转换比',
      prop: 'sapunitrate',
      type: 'content',
    },
  ]
}

export default new ListModel()