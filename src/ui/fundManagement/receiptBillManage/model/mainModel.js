import { dateFormat } from '@/utils/format'

class MainModel {
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoName',
    },
    {
      label: '收款单号',
      prop: 'raNo',
    },
    {
      label: '收款类型',
      prop: 'raClass',
      type: 'select',
      options: [{ value: '一般收款', label: '一般收款' }],
    },
    {
      label: '制单日期',
      prop: 'issueDate',
    },
    {
      label: '付款公司',
      prop: 'paymentCo',
    },
    {
      label: '付款方式',
      prop: 'payMode',
      type: 'select',
      options: [
        { value: '电汇', label: '电汇' },
        { value: '银行承兑汇票', label: '银行承兑汇票' },
      ],
    },
    {
      label: '票据号',
      prop: 'ticketNo',
    },
    {
      label: '收款行',
      prop: 'bankName1',
    },
    {
      label: '收款帐号',
      prop: 'acountNo1',
    },
    {
      label: '制单人',
      prop: 'empName',
    },
    {
      label: '金额',
      prop: 'amntFeeSum',
    },
    {
      label: '币种',
      prop: 'currencyCode',
    },
    {
      label: 'CNY汇率',
      prop: 'exchRate',
    },
    {
      label: '确认标识',
      prop: 'comform',
      type: 'select',
      options: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
    {
      label: '确认日期',
      prop: 'recDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '财务',
      prop: 'acctorName1',
    },
    {
      label: '领用金额',
      prop: 'amount',
    },
    {
      label: '未领余额',
      prop: 'amountYe',
    },
    {
      label: 'SAP凭证号',
      prop: 'sapOrderNo',
    },
    {
      label: 'SAP创建日期',
      prop: 'sapCreateDate',
    },
    {
      label: 'SAP年度',
      prop: 'sapYear',
    },
    {
      label: '收款说明',
      prop: 'commentF',
    },
    {
      label: '总账科目',
      prop: 'refNo',
    },
    {
      label: '贴现',
      prop: 'discountFlag',
      type: 'select',
      options: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
    {
      label: '贴现日期',
      prop: 'discountDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: 'SAP过账日期',
      prop: 'recDate1',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
  ]
}

export default new MainModel()
