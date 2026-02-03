import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'poNo',
      label: '单据号',
    },
    {
      prop: 'titleName',
      label: '标题',
    },
    {
      prop: 'countryName',
      label: '登记国家',
      // columns: Storage.get('enumList').currencyCode,
      // customFieldName: {
      //   value: 'countryName',
      //   text: 'countryCode',
      // },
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
      prop: 'refnotitle1',
      label: '项目类型',
      columns: [{ value: '一般项目', label: '一般项目' }],
    },
    {
      prop: 'postatus',
      label: '执行状态',
      type: 'select',
      columns: Storage.get('enumList').orderStatus,
    },
    {
      prop: 'orgName',
      label: '部门',
    },
    {
      prop: 'empName',
      label: '申请人',
    },
    {
      prop: 'poDate',
      label: '申请日期',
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
