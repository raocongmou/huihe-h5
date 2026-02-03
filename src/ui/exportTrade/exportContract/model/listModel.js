import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'

class ListModel {
  title = '出口合同查询'
  path = '/exportTrade/exportContract/detail'
  primaryKey = 'docentry1'
  objNo = 'orderNo'
  formConfigs = (instance) => {
    return [
      {
        label: '出口合同号',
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
      label: '客户名称',
      prop: 'coNameE',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtnamec',
      type: 'content',
    },
    {
      label: '制单日期',
      prop: 'orderDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd HH:mm:ss')
      }
    },
    {
      label: '签约日期',
      prop: 'signDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: '是否上传双签',
      prop: 'doubleFlag',
      type: 'content',
    },
    {
      label: '出库状态',
      prop: 'cktype',
      type: 'content',
    },
    {
      label: '已出运数量',
      prop: 'invqtty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '未出运数量',
      prop: 'noinvqtty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '已出库数量',
      prop: 'imqtty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '未出库数量',
      prop: 'noimqtty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '销售单价',
      prop: 'unitprice',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '销售数量',
      prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '销售金额',
      prop: 'subprice',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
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
