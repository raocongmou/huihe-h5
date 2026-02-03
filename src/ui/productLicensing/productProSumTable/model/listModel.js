import { dateFormat } from '@/utils/format'

class ListModel {
  title = '产品立项汇总表查询'
  path = ''
  primaryKey = ''
  formConfigs = (instance) => {
    return [
      {
        prop: 'orgCoNo',
        label: '公司编码',
        type: 'popup',
      },
      {
        prop: 'year1',
        label: '统计年份',
        type: 'year'
      },
    ]
  }
  lists = [
    {
      label: '公司名称',
      prop: 'orgCoNo',
      type: 'content',

      
    },
    {
      label: '农药申报数量(个)',
      prop: 'cfcount',
      type: 'content',
    },
    {
      label: '总费用(万元)',
      prop: 'feetotal',
      type: 'content',
    },
    {
      label: '第一年费用(万元)',
      prop: 'fee1',
      type: 'content',
    },
    {
      label: '第二年费用(万元)',
      prop: 'fee2',
      type: 'content',
    },
    {
      label: '第三年费用(万元)',
      prop: 'fee3',
      type: 'content',
    },
  ]
}

export default new ListModel()
