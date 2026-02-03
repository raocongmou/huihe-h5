import { dateFormat } from '@/utils/format'

class MainModel {
  formConfigs = [
    {
      prop: 'seq_No',
      label: '统一编号',
    },
    {
      prop: 'entry_Id',
      label: '报关单号',
    },
    {
      prop: 'trade_co',
      label: '发货单位名称',
    },
    {
      prop: 'trade_coNo',
      label: '发货单位编号',
    },
    {
      prop: 'contr_No',
      label: '合同协议号',
    },
    {
      prop: 'd_Date',
      label: '申报日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'expDate',
      label: '出口日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'docStatusNameC',
      label: '报关单状态',
    },
    {
      prop: 'pdtName',
      label: '报关单品名',
    },
    {
      prop: 'currencyName',
      label: '报关单币种',
    },
    {
      prop: 'amount',
      label: '报关单金额',
    },
    {
      prop: 'invoiceNo',
      label: '出口发票号',
    },
    {
      prop: 'employeeName',
      label: '业务员',
    },
  ]
}

export default new MainModel()
