import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'poNo',
      label: '公司代码',
    },
    {
      prop: 'titleName',
      label: '公司名称',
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
