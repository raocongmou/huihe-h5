import { dateFormat } from "@/utils/format"

class MainModel {
  formConfigs = [
    {
      label: '信用证号',
      prop: 'creditNo',
    },
    {
      label: '公司编号',
      prop: 'refNo',
    },
    {
      label: '收件日期',
      prop: 'getDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '开证银行',
      prop: 'issuingbank',
    },
    {
      label: '开证日期',
      prop: 'issueDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '通知行',
      prop: 'negobank',
    },
    {
      label: '管理员',
      prop: 'empName',
    },
    {
      label: '出口合同',
      prop: 'contractNo',
    },
    {
      label: '出口发票',
      prop: 'invoiceNo',
    },
    {
      label: '目的港',
      prop: 'portdes',
    },
    {
      label: '平台公司',
      prop: 'orgCoNoName',
    },
    {
      label: '截止装运期',
      prop: 'lastshipDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '货物名称',
      prop: 'pdtName',
    },
    {
      label: '信用证通知编号',
      prop: 'noticeNo',
    },
    {
      label: '信用证有效期',
      prop: 'expDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '到证日期',
      prop: 'recieveDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '信用证有效地址',
      prop: 'expadd',
    },
    {
      label: '客户名称',
      prop: 'coNamee',
    },
    {
      label: '信用证所有者',
      prop: 'employeeName',
    },
    {
      label: '送出日期',
      prop: 'sendDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '领用标识',
      prop: 'statusFlag',
      type: 'select',
      options: [
        { value: 'Y', label: '已经送出' },
        { value: 'N', label: '未送出' },
        { value: 'L', label: '注销' },
      ],
    },
    {
      label: '开证金额',
      prop: 'lcamount',
    },
    {
      label: '币种',
      prop: 'currencyCode',
    },
    {
      label: 'USD汇率',
      prop: 'exchrate',
    },
    {
      label: '开证金额(USD)',
      prop: 'lcamountUsd',
    },
    {
      label: '审证日期',
      prop: 'auditDate',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      label: '审证状态',
      prop: 'auditstaus',
      type: 'select',
      options: [
        { value: 'U', label: '未审证' },
        { value: 'Y', label: '已经审证' },
        { value: 'N', label: '审证有问题' },
      ],
    },
    {
      label: '审证人',
      prop: 'auditorName',
    },
    {
      label: '审证记录',
      prop: 'auditvalue',
    },
    {
      label: '打包标识',
      prop: 'packFlag',
      type: 'select',
      options: [
        { value: 'Y', label: '是' },
        { value: 'N', label: '否' },
      ],
    },
    {
      label: '打包金额',
      prop: 'packsum',
    },
    {
      label: '打包银行',
      prop: 'packbank',
    },
    {
      label: '备注',
      prop: 'remark',
    },
  ]
}

export default new MainModel()
