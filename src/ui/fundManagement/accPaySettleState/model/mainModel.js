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
        text: 'orgName'
      }
    },
    {
      prop: 'vtext',
      label: '销售组织',
    },
    {
      prop: 'orgName1',
      label: '销售组织名称',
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
      prop: 'vendorName',
      label: '往来公司',
    },
    {
      prop: 'settleNo',
      label: '结算单号',
    },
    {
      prop: 'settleDate',
      label: '结算日期',
    },
    {
      prop: 'sapVendorNo',
      label: 'SAP供应商编号',
    },
    {
      prop: 'auditStatus',
      label: '审批状态',
      type: 'select',
      columns: Storage.get('enumList').auditStatus,
    },
    {
      prop: 'auditDate',
      label: '审批日期',
    },
    {
      prop: 'payMode',
      label: '付款方式',
      type: 'select',
      columns: [
        { value: '电汇', label: '电汇' },
        { value: '承兑', label: '承兑' },
        { value: '电汇/承兑', label: '电汇/承兑' },
      ],
    },
    {
      prop: 'payType',
      label: '付款类型',
      type: 'select',
      columns: [
        { value: '到票支付', label: '到票支付' },
        { value: '预付款', label: '预付款' },
        { value: '前期发票支付', label: '前期发票支付' },
      ],
    },
    {
      prop: 'bankName',
      label: '银行名称',
    },
    {
      prop: 'accountNo',
      label: '银行账号',
    },
    {
      prop: 'duePayDate',
      label: '应付日期',
    },
    {
      prop: 'payFlag',
      label: '付款标识',
      type: 'select',
      columns: [
        { value: 0, label: '未生成付款单' },
        { value: 1, label: '已生成付款单' },
      ],
    },
    {
      prop: 'payNo',
      label: '付款单号',
    },
    {
      prop: 'currency',
      label: '币种',
      type: 'select',
      columns: Storage.get('enumList').auditStatus,
    },
    {
      prop: 'exchRate',
      label: '汇率',
    },
    {
      prop: 'prepay_hx',
      label: '预付款核销',
    },
    {
      prop: 'payable_hx',
      label: '应付款核销',
    },
    {
      prop: 'amount',
      label: '付款金额',
    },
    {
      prop: 'empName',
      label: '制单人',
    },
    {
      prop: 'remark',
      label: '备注',
    },
  ]
}

export default new MainModel()
