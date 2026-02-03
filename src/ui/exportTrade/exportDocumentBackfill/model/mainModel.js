import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'invoiceNo',
      label: '发票号',
    },
    {
      prop: 'orderNo',
      label: '出口合同号',
    },
    {
      prop: 'refNoTitle3',
      label: '报关单号',
    },
    {
      prop: 'invoiceDate',
      label: '发票日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'jhDate1',
      label: '预计收汇日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'totalprice',
      label: '发票金额',
    },
    {
      prop: 'conformDate',
      label: '收货日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'exchangerate',
      label: '原币折CNY汇率',
    },
    {
      prop: 'recamount',
      label: '已收汇金额',
    },
    {
      prop: 'dlvterm',
      label: '价格条款',
    },
    {
      prop: 'dlvport',
      label: '价格条款港口',
    },
    {
      prop: 'currencyCode',
      label: '币种',
      type: 'select',
      columns: Storage.get('enumList').currencyCode,
    },
    {
      prop: 'orgName',
      label: '业务部门',
    },
    {
      prop: 'employeeName',
      label: '业务员',
    },
    {
      prop: 'empName',
      label: '录入人',
    },
    {
      prop: 'orgCoNo',
      label: '平台公司',
      type: 'select',
      columns: Storage.get('orgCoList'),
      customFieldName: {
        value: 'orgNo',
        text: 'orgName',
      }
    },
    {
      prop: 'settleFlag',
      label: '收汇完成标识',
      type: 'select',
      columns: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
    {
      prop: 'contrlb',
      label: '回填完成标识',
      type: 'select',
      columns: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
  ]
}

export default new MainModel()
