import { dateFormat } from "@/utils/format"

class ListModel {
  title = '登记公司查询'
  path = '/productLicensing/registCompany/detail'
  primaryKey = 'oid'
  formConfigs = (instance) => {
    return [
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
        prop: 'poDateRange',
        label: '录入日期',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.poDateRange = [start, end]
          form.poDate1 = start
          form.poDate2 = end
        }
      },
    ]
  }
  lists = [
    {
      label: '公司代码',
      prop: 'poNo',
      type: 'content',
    },
    {
      label: '公司名称',
      prop: 'titleName',
      type: 'content',
    },
    {
      label: '录入日期',
      prop: 'poDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: '录入人',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
