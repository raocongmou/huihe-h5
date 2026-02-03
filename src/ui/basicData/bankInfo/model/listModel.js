class ListModel {
  title = '海关编码资料查询'
  formConfigs = (instance) => {
    return [
      {
        label: '银行名称',
        prop: 'bankNameC',
      },
    ]
  }
  lists = [
    {
      label: '银行代码',
      prop: 'bankCode',
      type: 'content',
    },
    {
      label: '银行名称',
      prop: 'bankNameC',
      type: 'content',
    },
    {
      label: '平台公司代码',
      prop: 'coNo',
      type: 'content',
    },
    {
      label: '银行简称',
      prop: 'negoBankAbb',
      type: 'content',
    },
    {
      label: '银行账号',
      prop: 'accountNo',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '财务科目编码',
      prop: 'memo',
      type: 'content',
    },
    {
      label: '启用标记',
      prop: 'usageFlag',
      type: 'content',
    },
  ]
  handleAdd = (instance) => {
    instance.exposed.bankInfoDialogRef.value.show({
      editStatus: 'add', 
    })
  }
  handleUpDate = (instance, row) => {
    instance.exposed.bankInfoDialogRef.value.show({
      editStatus: 'update', 
      ...row
    })
  }
  handlePreview = (instance, row) => {
    instance.exposed.bankInfoDialogRef.value.show({
      editStatus: 'preview', 
      ...row
    })
  }
}

export default new ListModel()