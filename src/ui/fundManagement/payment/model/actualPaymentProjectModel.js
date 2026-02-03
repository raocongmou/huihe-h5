import { dateFormat } from '@/utils/format'

class ActualPaymentProjectModel {
  actualPaymentProjectConfig = [
    {
      label: '付款日期',
      prop: 'payDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '付款项目',
      prop: 'payItem',
    },
    {
      label: '会计凭证',
      prop: 'kjPz',
    },
    {
      label: '会计年度',
      prop: 'kjNd',
    },
    {
      label: 'SAP实际付款方式',
      prop: 'payType',
      type: 'select',
      columns: [
        {
          value: '0',
          label: '电汇',
        },
        {
          value: '1',
          label: '承兑',
        },
        {
          value: '2',
          label: '电汇/承兑',
        },
      ],
    },
    {
      label: '电汇金额',
      prop: 'amountDh',
    },
    {
      label: '过账日期',
      prop: 'dateGz',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '承兑金额',
      prop: 'amountCd',
    },
    {
      label: '出纳',
      prop: 'payUser',
    },
  ]
}

export default new ActualPaymentProjectModel()
