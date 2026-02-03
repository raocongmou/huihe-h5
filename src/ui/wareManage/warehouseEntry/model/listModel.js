import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '入库单查询'
  path = '/wareManage/warehouseEntry/detail'
  primaryKey = 'wareHsId'
  objNo = 'wareHsNo'
  formConfigs = (instance) => {
    return [
      {
        label: '入库单号',
        prop: 'wareHsNo',
      },
      {
        label: '采购合同号',
        prop: 'purchaseNo',
      },
      {
        label: '供应商名称',
        prop: 'vendorName',
      },
      {
        label: '商品名称',
        prop: 'pdtName',
      },
      {
        label: '制单日期',
        prop: 'wareDate',
      },
      {
        label: '采购部门',
        prop: 'orgName',
      },
      {
        label: '采购员',
        prop: 'employeeName',
      },
      {
        label: '入库状态',
        prop: 'cFlagName1',
        type: 'select',
        columns: [
          { label: '未入库', value: 0 },
          { label: '部分入库', value: 1 },
          { label: '全部入库', value: 2 },
        ],
      },
      {
        label: '制单日期',
        prop: 'wareDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.wareDateRange = [start, end]
          form.startWareDate = start
          form.endWareDate = end
        },
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
    ]
  }
  lists = [
    {
      prop: 'wareHsNo',
      prop1: '',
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
      label: '供应商名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: '制单日期',
      prop: 'wareDate',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      type: 'content',
    },
    {
      label: '入库状态',
      prop: 'cFlagName1',
      type: 'content',
    },
    {
      label: '入库总额',
      prop: 'amntRmb',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    // {
    //   label: '采购数量',
    //   prop: 'totalQuantity',
    //   type: 'content',
    //   setDictionary: (item, prop) => {
    //     return moneyFormat(item[prop])
    //   }
    // },
    {
      label: '应入数量',
      prop: 'inQnttyPieceIn',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '实际入库数量',
      prop: 'recQnttyPiece',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: 'SAP入库数量',
      prop: 'sapQty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      }
    },
    {
      label: '验收日期',
      prop: 'recieveDate',
      type: 'content',
      setDictionary: (item, prop) => {
        return dateFormat(item[prop], 'yyyy-MM-dd')
      }
    },
    {
      label: 'SAP采购订单号',
      prop: 'oriSapVouNo',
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
