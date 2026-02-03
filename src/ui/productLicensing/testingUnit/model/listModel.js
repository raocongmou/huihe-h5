import { dateFormat } from "@/utils/format"

class ListModel {
  title = '试验单位查询'
  path = '/productLicensing/testingUnit/detail'
  primaryKey = 'oid'
  formConfigs = (instance) => {
    return [
      {
        prop: 'poNo',
        label: '单位编号',
      },
      {
        prop: 'titleName',
        label: '单位名称',
      }
    ]
  }
  lists = [
    {
      label: '单据编号',
      prop: 'poNo',
      type: 'content',
    },
    {
      label: '单位名称',
      prop: 'titleName',
      type: 'content',
    },
    {
      label: '承担人',
      prop: 'cdr',
      type: 'content',
    },
    {
      label: '承担人电话',
      prop: 'cdrTel',
      type: 'content',
    },
    {
      label: '项目',
      prop: 'xm',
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
