import Storage from '@/utils/storage'
import { dateFormat } from '@/utils/format'

class OecdGlpModel {
  formConfigs = [
    {
      prop: 'type',
      label: 'OECD-GLP报告',
    },
    {
      prop: 'prodName',
      label: '项目名称',
    },
    {
      prop: 'refno1',
      label: '子项目名称',
    },
    {
      prop: 'refno2',
      label: '实验室',
    },
    {
      prop: 'contractNo',
      label: '合同号',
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

export default new OecdGlpModel()
