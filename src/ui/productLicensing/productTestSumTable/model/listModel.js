import { dateFormat } from '@/utils/format'

class ListModel {
  title = '产品试验汇总表查询'
  path = ''
  primaryKey = ''
  formConfigs = (instance) => {
    return [
      {
        prop: 'prodname1',
        label: '试验项目',
      },
      {
        prop: 'pmanufactory',
        label: '试验单位',
      },
      {
        prop: 'prodName',
        label: '农药名称',
      },
      {
        prop: 'control1',
        label: '制剂/原药',
        type: 'select',
        columns: [
          { value: '0', label: '制剂' },
          { value: '1', label: '原药' },
        ],
      },
      {
        prop: 'employeeNo',
        label: '承担人',
      },
      {
        prop: 'orgcoName',
        label: '公司名称',
      },
      {
        prop: 'issueDate',
        label: '安排日期',
        type: 'daterange',
        confirm: (form, start, end, instance) => {
          form.issueDate = [start, end]
          form.issueDate1 = start
          form.issueDate2 = end
        },
      },
      {
        prop: 'predocDate',
        label: '预计报告日期',
        type: 'daterange',
        confirm: (form, start, end, instance) => {
          form.predocDate = [start, end]
          form.predocDate1 = start
          form.predocDate2 = end
        },
      },
    ]
  }
  lists = [
    {
      label: '制剂/原药',
      prop: 'control1Name',
      type: 'content',
    },
    {
      label: '公司名称',
      prop: 'orgCoNo',
      type: 'content',
    },
    {
      label: '农药名称',
      prop: 'prodName',
      type: 'content',
    },
    {
      label: '配比',
      prop: 'proddescript',
      type: 'content',
    },
    {
      label: '剂型',
      prop: 'refno1',
      type: 'content',
    },
    {
      label: '农药类型',
      prop: 'refno2',
      type: 'content',
    },
    {
      label: '作物',
      prop: 'refno3',
      type: 'content',
    },
    {
      label: '试验项目',
      prop: 'prodname1',
      type: 'content',
    },
    // {
    //   label: '试验单位',
    //   prop: 'pmanufactory',
    //   type: 'content',
    // },
    // {
    //   label: '承担人',
    //   prop: 'cdr',
    //   type: 'content',
    // },
    // {
    //   label: '联系电话',
    //   prop: 'refNo31',
    //   type: 'content',
    // },
    // {
    //   label: '防治对象',
    //   prop: 'specification',
    //   type: 'content',
    // },
    {
      label: '开始日期',
      prop: 'issueDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      },
    },
    {
      label: '预算费用(万元)',
      prop: 'feetotal',
      type: 'content',
    },
    {
      label: '承担人',
      prop1: 'orgName',
      prop2: 'cdr',
      type: 'footer',
    },
  ]
}

export default new ListModel()
