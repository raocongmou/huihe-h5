import Storage from '@/utils/storage'
import { dateFormat } from '@/utils/format'

class OtherModel {
  formConfigs = [
    {
      prop: 'type',
      label: '其他费用项目',
    },
    {
      prop: 'prodName',
      label: '费用项目',
    },
    {
      prop: 'refno1',
      label: '费用类型',
    },
    {
      prop: 'feetotal',
      label: '已付费用(万元)',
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

export default new OtherModel()
