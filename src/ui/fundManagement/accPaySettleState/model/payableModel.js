import { dateFormat } from '@/utils/format'

export default class PayableModel {
  static #hxTypeList = [
    {
      value: 'payable',
      label: '应付款',
    },
    {
      value: 'prepay',
      label: '预付款',
    },
  ]
  static payableConfig = [
    {
      prop: 'hxType',
      label: '核销类型',
      formatter: (row) => {
        if (row) {
          for (let i = 0; i < PayableModel.#hxTypeList.length; i++) {
            const item = PayableModel.#hxTypeList[i]
            if (item.value === row.trim() || item.label === row) {
              return item.label
            }
          }
          return row
        } else {
          return ''
        }
      },
    },
    {
      prop: 'hxAmount',
      label: '核销金额',
    },
    {
      prop: 'objectNo',
      label: '单据编号',
    },
    {
      prop: 'docNo',
      label: '单据号',
    },
    {
      prop: 'pdtNo',
      label: '物料号',
    },
    {
      prop: 'pdtName',
      label: '商品',
    },
    {
      prop: 'spec',
      label: '规格',
    },
    {
      prop: 'hl',
      label: '含量',
    },
    {
      prop: 'atr',
      label: '税率',
    },
    {
      prop: 'unit',
      label: '采购单位',
    },
    {
      prop: 'quantity',
      label: '数量',
    },
    {
      prop: 'unitPrice',
      label: '单价',
    },
    {
      prop: 'orderNo',
      label: '采购合同',
    },
    {
      prop: 'sapOrderNo',
      label: 'SAP采购订单号',
    },
    {
      prop: 'sapVouNo',
      label: 'SAP物料凭证号',
    },
    {
      prop: 'sapOrderNo1',
      label: 'SAP关联采购订单号',
    },
    {
      prop: 'sapVouNo1',
      label: 'SAP关联物料凭证号',
    },
    {
      prop: 'sapOrderNo2',
      label: 'SAP采购订单组号',
    },
    {
      prop: 'sapVouNo2',
      label: 'SAP物料凭证组号',
    },
    {
      prop: 'sapSysDate',
      label: 'SAP过账日期',
    },
  ]
}