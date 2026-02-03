import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoName',
    },
    {
      prop: 'orgName1',
      label: '销售公司',
    },
    {
      label: '业务部门',
      prop: 'orgName',
    },
    {
      label: '业务员',
      prop: 'employeeName',
    },
    {
      label: '客户名称',
      prop: 'coNameE',
    },
    {
      label: '出口合同号',
      prop: 'orderNo',
    },
    {
      prop: 'custRefNo',
      label: '客户合同号',
    },
    // {
    //   label: '销售类型',
    //   prop: 'refNoTitle3',
    //   type: 'select',
    //   columns: [
    //     { value: 'ZBCK', label: 'ZBCK 生产公司出口销售订单' },
    //     { value: 'ZBYR', label: 'ZBYR 原材料销售订单' },
    //     { value: 'ZBZK', label: 'ZBZK 转口贸易销售订单' },
    //   ],
    // },
    {
      label: '合同类型',
      prop: 'refNoTitle1',
    },
    {
      label: '签约日期',
      prop: 'signDate',
      formatter: (row) => {
        return dateFormat(row)
      },
    },
    {
      label: '签约地点',
      prop: 'signSite',
    },
    {
      label: '贸易方式',
      prop: 'orderType',
    },
    {
      label: '客户账期',
      prop: 'refNoTitle2',
    },
    {
      label: '价格条款',
      prop: 'dlvTerm',
    },
    {
      label: '价格口岸',
      prop: 'dlvPort',
    },
    {
      label: '付款方式',
      prop: 'payTerm',
    },
    {
      label: '付款期限',
      prop: 'expectDays',
    },
    {
      label: '装运港',
      prop: 'portShipping',
    },
    {
      label: '目的港',
      prop: 'portDesignation',
    },
    {
      prop: 'empName',
      label: '制单人',
    },
    {
      label: '制单日期',
      prop: 'orderDate',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'select',
      columns: Storage.get('enumList').currencyCode,
    },
    {
      label: '合同金额',
      prop: 'totalPrice',
      type: 'fixed',
    },
    {
      label: '原币折RMB汇率',
      prop: 'exchangerate',
      type: 'fixed',
    },
    {
      label: '人民币金额',
      prop: 'rmbTotalPrice',
      type: 'fixed',
    },
    {
      prop: 'prepayDate',
      label: '预付日期',
    },
    {
      prop: 'preProportion',
      label: '预付比例(%)',
      type: 'fixed',
    },
    {
      prop: 'preSum',
      label: '预付款金额',
      type: 'fixed',
    },
    {
      label: '审批状态',
      prop: 'auditStatusName',
    },
    {
      label: '运抵国',
      prop: 'countryName',
    },
    {
      label: '执行状态',
      prop: 'status',
      type: 'select',
      columns: Storage.get('enumList').orderStatus,
    },
    {
      prop: 'userComment',
      label: '备忘录',
    },
    // {
    //   label: '运输方式',
    //   prop: 'shipVia',
    // },
    // {
    //   label: '投保公司',
    //   prop: 'tbCom',
    // },
    // {
    //   label: '投保比例%',
    //   prop: 'tbjc',
    // },
    // {
    //   label: '投保费率(%)',
    //   prop: 'tbrate',
    // },
    // {
    //   label: '投保金额(CNY)',
    //   prop: 'tbamount',
    // },
    // {
    //   label: '投保费(CNY)',
    //   prop: 'tbfee',
    // },
    // {
    //   label: '合同所需单据(中文)',
    //   prop: 'docc',
    // },
    // {
    //   label: '合同所需单据(英文)',
    //   prop: 'doce',
    // },
  ]
}

export default new MainModel()
