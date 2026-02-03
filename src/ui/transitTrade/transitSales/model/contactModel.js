class ContactModel {
  buyerContact = [
    {
      label: '公司名称',
      prop: 'coName',
      type: 'textarea',
    },
    {
      label: '地址',
      prop: 'coAddr',
      type: 'textarea',
    },
    {
      label: '信用代码',
      prop: 'title',
      type: 'input',
    },
    {
      label: '收款银行',
      prop: 'bankname',
    },
    {
      label: '银行地址',
      prop: 'bankaddr',
    },
    {
      label: '银行帐号',
      prop: 'accountno',
    },
    {
      label: 'SWIFT',
      prop: 'swift',
    },
  ]
  sellerContact = [
    {
      label: '客户名称',
      prop: 'coName',
      type: 'textarea',
    },
    {
      label: '地址',
      prop: 'coAddr',
      type: 'textarea',
    },
    {
      label: '国家',
      prop: 'country',
    },
    {
      label: '联系人',
      prop: 'contact',
    },
    {
      label: '电话',
      prop: 'phone',
    },
    {
      label: '传真',
      prop: 'fax',
    },
  ]
  supplyCompanyContact = [
    {
      label: '公司名称',
      prop: 'coName',
      type: 'textarea',
    },
    {
      label: '地址',
      prop: 'coAddr',
      type: 'textarea',
    },
    {
      label: '信用代码',
      prop: 'title',
    },
    {
      label: '收款银行',
      prop: 'bankname',
    },
    {
      label: '银行帐号',
      prop: 'accountno',
    },
    {
      label: 'SWIFT',
      prop: 'swift',
    },
  ]
}

export default new ContactModel()