import { dateFormat } from '@/utils/format'

class BillDetailsModel {
  billDetailsModelConfig = [
    {
      label: '票据号码',
      prop: 'docNo',
    },
    {
      label: '票据金额',
      prop: 'amount',
    },
    {
      label: '出票日期',
      prop: 'docDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '到期日期',
      prop: 'dueDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '出票行',
      prop: 'issueBank',
    },
    {
      label: '出票人',
      prop: 'drawer',
    },
    {
      label: '票据前手',
      prop: 'preNote',
    },
  ]
}

export default new BillDetailsModel()