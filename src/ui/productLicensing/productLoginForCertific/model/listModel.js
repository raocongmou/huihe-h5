import { dateFormat } from "@/utils/format"

class ListModel {
  title = '产品立项登记查询'
  path = '/productLicensing/productLoginForCertific/detail'
  primaryKey = 'docentry'
  formConfigs = (instance) => {
    return [
      {
        prop: 'poNo',
        label: '申请编号',
      },
      {
        prop: 'prodName',
        label: '农药名称',
      },
      {
        prop: 'poDateRange',
        label: '录入日期',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.poDateRange = [start, end]
          form.startPoDate = start
          form.endPoDate = end
        },
      },
    ]
  }
  lists = [
    {
      label: '单据编号',
      prop: 'poNo',
      type: 'content',
    },
    {
      label: '配比',
      prop: 'proddescript',
      type: 'content',
    },
    {
      label: '农药名称',
      prop: 'prodName',
      type: 'content',
    },
    {
      label: '剂型',
      prop: 'refno1',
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
      label: '申请人',
      prop1: 'orgName',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
