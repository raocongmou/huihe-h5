import { moneyFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'
import { dateFormat } from '@/utils/format'

class ListModel {
  title = '应付款结算单查询'
  path = '/fundManagement/accPaySettleState/detail'
  primaryKey = 'settleId'
  objNo = 'settleNo'
  formConfigs = (instance) => {
    return [
      {
        prop: 'payNo',
        label: '付款单',
      },
      {
        prop: 'payNo1',
        label: '预付款单',
      },
      {
        prop: 'poNo',
        label: '采购合同',
      },
      {
        prop: 'settleNo',
        label: '结算单',
      },
      {
        prop: 'settleDateRange',
        label: '结算日期',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.settleDateRange = [start, end]
          form.startSettleDate = start
          form.endSettleDate = end
        },
      },
      {
        prop: 'currencyCode',
        label: '币种',
        type: 'select',
        columns: Storage.get('enumList').currencyCode,
      },
      {
        prop: 'employeeName',
        label: '业务员',
      },
      {
        prop: 'auditStatus',
        label: '审批状态',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        prop: 'vendorName',
        label: '供应商名称',
      },
      {
        prop: 'sapVendorNo',
        label: '供应商SAP编号',
      },
    ]
  }
  lists = [
    {
      label: '审批状态',
      prop: 'auditStatus',
      type: 'content',
    },
    {
      label: '结算单号',
      prop: 'settleNo',
      type: 'content',
    },
    {
      label: '供应商名称',
      prop: 'vendorName',
      type: 'content',
    },
    {
      label: '供应商SAP编号',
      prop: 'sapVendorNo',
      type: 'content',
    },
    {
      label: '币种',
      prop: 'currency',
      type: 'content',
    },
    {
      label: '应付款金额',
      prop: 'amount',
      type: 'content',
    },
    {
      label: '应付款核销',
      prop: 'payable_hx',
      type: 'content',
    },
    {
      label: '预付款核销',
      prop: 'prepay_hx',
      type: 'content',
    },
    {
      label: '平台公司',
      prop: 'orgCoNo',
      type: 'content',
    },
    {
      label: '制单人',
      prop: 'empName',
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
