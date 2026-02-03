class ListModel {
  title = '海关编码资料查询'
  formConfigs = (instance) => {
    return [
      {
        label: '海关编码',
        prop: 'pdtCodeC',
      },
      {
        label: '中文名称',
        prop: 'pdtNameC',
      },
    ]
  }
  lists = [
    {
      label: '海关商品代码',
      prop: 'pdtCodeC',
      type: 'content',
    },
    {
      label: '中文名称',
      prop: 'pdtNameC',
      type: 'content',
    },
    {
      label: '单位',
      prop: 'unitC',
      type: 'content',
    },
    {
      label: '增值税征税率',
      prop: 'atr',
      type: 'content',
    },
    {
      label: '增值税退税率',
      prop: 'dtra',
      type: 'content',
    },
    {
      label: '消费税征税率',
      prop: 'trc',
      type: 'content',
    },
    {
      label: '消费税退税率',
      prop: 'dtrc',
      type: 'content',
    },
    {
      label: '关税税率',
      prop: 'trcst',
      type: 'content',
    },
  ]
}

export default new ListModel()