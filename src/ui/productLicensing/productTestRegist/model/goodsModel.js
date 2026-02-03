import Storage from '@/utils/storage'
import { dateFormat } from '@/utils/format'

class GoodsModel {
  formConfigs = [
    {
      prop: 'type',
      label: '试验类别',
      type: 'select',
      columns: [
        { value: '产品化学', label: '产品化学' },
        { value: '环境', label: '环境' },
        { value: '毒理', label: '毒理' },
        { value: '残留', label: '残留' },
        { value: '药效', label: '药效' },
      ],
    },
    {
      prop: 'prodName',
      label: '试验项目',
    },
    {
      prop: 'pmanufactory',
      label: '试验单位',
    },
    {
      prop: 'employeeNo',
      label: '承担人',
    },
    {
      prop: 'refno3',
      label: '承担人电话',
    },
    {
      prop: 'issueDate',
      label: '安排时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'shipmentDate',
      label: '开始时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'feetotal',
      label: '试验费用(万元)',
    },
    {
      prop: 'payDate',
      label: '付款时间',
    },
    {
      prop: 'predocDate',
      label: '预计收报告时间',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
    {
      prop: 'remark1',
      label: '备注',
    },
  ]
}

export default new GoodsModel()
