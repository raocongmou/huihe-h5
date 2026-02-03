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
      },
    },
    {
      prop: 'titleName',
      label: '标题',
    },
    {
      prop: 'employeeName',
      label: '申请人',
    },
    {
      prop: 'orgName',
      label: '部门',
    },
    {
      prop: 'poNo',
      label: '单据号',
    },
    {
      prop: 'inputDate',
      label: '登记时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'poDate',
      label: '立项时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'countryName',
      label: '登记国家',
    },
    {
      prop: 'prodName',
      label: '农药名称',
    },
    {
      prop: 'control1',
      label: '制剂/原药',
      columns: [
        { value: '0', label: '制剂' },
        { value: '1', label: '原药' },
      ],
    },
    {
      prop: 'orgcoName',
      label: '公司名称',
    },
    {
      prop: 'refno1',
      label: '剂型',
    },
    {
      prop: 'refno3',
      label: '作物',
    },
    {
      prop: 'proddescript',
      label: '配比',
    },
    {
      prop: 'refno2',
      label: '农药类型',
    },
    {
      prop: 'specification',
      label: '防治对象',
    },
    {
      prop: 'issueDate',
      label: '常温开始时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'shipmentDate',
      label: '计划下证时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'feetotal',
      label: '预算费用(万元)',
    },
    {
      prop: 'licensfee',
      label: '已付费用(万元)',
    },
    {
      prop: 'postatus',
      label: '执行状态',
      type: 'select',
      columns: Storage.get('enumList').orderStatus,
    },
    {
      prop: 'empName',
      label: '录入人',
    },
    {
      prop: 'createTime',
      label: '录入日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'remark',
      label: '备注',
    },
  ]
}

export default new MainModel()
