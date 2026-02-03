import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'poNo',
      label: '试验单位编号',
    },
    {
      prop: 'titleName',
      label: '试验单位名称',
    },
    {
      prop: 'empName',
      label: '录入人',
    },
    {
      prop: 'poDate',
      label: '录入日期',
      formatter: (row) => {
        return dateFormat(row, 'yyyy-MM-dd')
      },
    },
  ]
}

export default new MainModel()
