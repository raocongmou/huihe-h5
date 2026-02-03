import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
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
      prop: 'orgName1',
      label: '销售公司',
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
      prop: 'coNameE',
      label: '客户名称',
    },
    {
      prop: 'invoiceNo',
      label: '发票号',
    },
    {
      prop: 'orderType',
      label: '贸易方式',
    },
    {
      prop: 'currencyCode',
      label: '币种',
      type: 'select',
      columns: Storage.get('enumList').currencyCode,
    },
    {
      prop: 'totalprice',
      label: '发票金额',
    },
    {
      prop: 'empName',
      label: '制单人',
    },
    {
      prop: 'invoiceDate',
      label: '制单日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd HH:mm:ss')
      },
    },
    {
      prop: 'workday',
      label: '客户账期',
    },
    {
      prop: 'lockDate',
      label: '锁汇日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'jgDate',
      label: '交割日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'dlvport',
      label: '价格条款港口',
    },
    {
      prop: 'isLock',
      label: '是否锁汇',
    },
    {
      prop: 'lockAmount',
      label: '锁汇金额',
    },
    {
      prop: 'lockExchrate',
      label: '锁汇汇率',
    },
    {
      prop: 'bankYwNo',
      label: '银行业务号',
    },
    {
      prop: 'lockRemark',
      label: '备注',
    },
  ]
}

export default new MainModel()
