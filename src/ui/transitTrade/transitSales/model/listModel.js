import { moneyFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '转口销售合同查询'
  path = '/transitTrade/transitSales/detail'
  primaryKey = 'orderSId'
  objNo = 'orderNo'
  // primaryKey = 'docentry1'
  formConfigs = (instance) => {
    return [
      {
        label: '转口销售合同',
        prop: 'orderNo',
      },
      {
        label: '客户名称',
        prop: 'coNameE',
      },
      {
        label: '签约日期开始',
        prop: 'signDate1',
        type: 'date',
      },
      {
        label: '签约日期结束',
        prop: 'signDate2',
        type: 'date',
      },
      {
        label: '业务员',
        prop: 'employeeName',
      },
      {
        label: '部门名称',
        prop: 'orgName',
      },
      {
        label: '版本号',
        prop: 'docversion',
      },
    ]
  }
  lists = [
    {
      prop: 'orderNo',
      prop1: 'docversion',
      formatter: 'number',
      prop2: 'auditStatus',
      type: 'header',
      setDictionaryClass: (item) => {
        if (item === 'N') {
          return ' audit-bgc-red'
        } else if (item === 'UN') {
          return ' audit-bgc-red'
        } else if (item === 'Y') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-red'
        }
      },
      setDictionary: (prop) => {
        return filterDict(prop, 'auditStatus')
      },
    },
    {
      label: '签约日期',
      prop: 'signDate',
      type: 'content',
    },
    {
      label: '客户名称',
      prop: 'coNameE',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '定单金额',
      prop: 'totalPrice',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '业务员',
      prop1: 'orgName',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
