class ListModel {
  title = '产品立项登记查询'
  path = '/productLicensing/productProjectRegist/detail'
  primaryKey = 'docentry'
  formConfigs = (instance) => {
    return [
      {
        prop: 'poNo',
        label: '申请编号',
      },
      {
        prop: 'titleName',
        label: '标题',
      },
      {
        prop: 'prodName',
        label: '农药名称',
      },
      {
        prop: 'countryName',
        label: '登记国家',
      },
    ]
  }
  lists = [
    {
      label: '单据编号',
      prop: 'poNo',
      type: 'content',
    },
    {
      label: '标题',
      prop: 'titleName',
      type: 'content',
    },
    {
      label: '农药名称',
      prop: 'prodName',
      type: 'content',
    },
    {
      label: '登记国家',
      prop: 'countryName',
      type: 'content',
    },
    {
      label: '申请人',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
