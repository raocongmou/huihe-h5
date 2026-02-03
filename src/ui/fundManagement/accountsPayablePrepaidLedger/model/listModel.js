import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '付款单-货款查询'
  path = '/fundManagement/accountsPayablePrepaidLedger/detail'
  primaryKey = 'accountId'
  objNo = 'pkId'
  formConfigs = (instance) => {
    return [
      {
        prop: 'vendorName',
        label: '供应商名称',
      },
      {
        prop: 'sapVendorNo',
        label: '供应商SAP编码',
      },
    ]
  }
  lists = [
    {
      label: 'SAP供应商编号',
      prop: 'sapVendorNo',
      type: 'content',
    },
    {
      label: '供应商名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currency',
      type: 'content',
    },
    {
      label: '应付金额',
      prop: 'payable',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '预付款',
      prop: 'prepay',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '应付余额',
      prop: 'balance',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '结算应付金额',
      prop: 'payable1',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
    {
      label: '核销预付金额',
      prop: 'prepay1',
      type: 'content',
      setDictionary: (item, prop) => {
        return item[prop] && moneyFormat(item[prop])
      },
    },
  ]
}

export default new ListModel()
