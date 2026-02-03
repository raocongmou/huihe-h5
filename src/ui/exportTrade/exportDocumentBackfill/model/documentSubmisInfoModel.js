import Storage from '@/utils/storage'

class DocumentSubmisInfoModel {
  formConfigs = [
    {
      prop: 'jdFlag',
      label: '交单',
      type: 'select',
      columns: [
        { value: 1, label: '是' },
        { value: 0, label: '否' },
      ],
    },
    {
      prop: 'acceptFlag',
      label: '承兑',
      type: 'select',
      columns: [
        { value: 1, label: '是' },
        { value: 0, label: '否' },
      ],
    },
    
    {
      prop: 'discountFlag',
      label: '贴现',
      type: 'select',
      columns: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
    {
      prop: 'negobank',
      label: '交单银行',
      type: 'input',
    },
    {
      prop: 'postNo',
      label: '快件号',
    },
    {
      prop: 'bkcontactman',
      label: '对方编号',
    },
    {
      prop: 'commodity',
      label: '确认人',
    },
    {
      id: 1,
      prop: 'bksignDate',
      label: '押汇日期',
    },
    {
      prop: 'jhDate1',
      label: '预计收款日期',
    },
    {
      prop: 'bkpostNo',
      label: '银行寄单快件号',
    },
    {
      prop: 'bkpostref',
      label: '银行编号',
    },
    {
      prop: 'usercommit',
      label: '用户备注',
    },
  ]
}

export default new DocumentSubmisInfoModel()
