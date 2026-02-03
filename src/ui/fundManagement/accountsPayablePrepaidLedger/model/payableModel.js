import { dateFormat } from '@/utils/format'

class PayableModel {
  hxFlagList = [
    {
      value: '0',
      label: '未核销完成',
    },
    {
      value: '1',
      label: '核销完成',
    },
  ]
  payableConfig = [
    {
      prop: 'doctype',
      label: '单据类型',
    },
    {
      prop: 'docno',
      label: '单据号',
    },
    {
      prop: 'docdate',
      label: '日期',
    },
    {
      prop: 'wareloc',
      label: '仓库',
    },
    {
      prop: 'orderno',
      label: '采购合同',
    },
    {
      prop: 'saporderno',
      label: 'SAP采购订单号',
    },
    {
      prop: 'sapvouno',
      label: 'SAP物料凭证号',
    },
    {
      prop: 'saporderno1',
      label: 'SAP物料凭证号',
    },
    {
      prop: 'sapvouno1',
      label: 'SAP关联物料凭证号',
    },
    {
      prop: 'saporderno2',
      label: 'SAP采购订单组号',
    },
    {
      prop: 'sapvouno2',
      label: 'SAP物料凭证组号',
    },
    {
      prop: 'sapsysdate',
      label: 'SAP过账日期',
    },
    {
      prop: 'paydate',
      label: '应付日期',
    },
    {
      prop: 'accountdays',
      label: '账期',
    },
    {
      prop: 'currency',
      label: '币种',
    },
    {
      prop: 'pdtno',
      label: '物料号',
    },
    {
      prop: 'pdtname',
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
      prop: 'unitprice',
      label: '单价',
    },
    {
      prop: 'amount',
      label: '金额',
    },
    {
      prop: 'hxamount',
      label: '已结算金额',
      // label: '核销金额',
    },
    {
      prop: 'hxamount1',
      label: '待结算应付金额',
      // label: '本次结算应付款',
      // label: '待确认结算核销金额',
    },
    {
      prop: 'balance',
      label: '未结算应付款',
      // label: '未核销金额',
    },
    {
      prop: 'hxflag',
      label: '核销完成标识',
      formatter: (row) => {
        if (row) {
          for (let i = 0; i < this.hxFlagList.length; i++) {
            const item = this.hxFlagList[i]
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
      prop: 'hxdate',
      label: '核销完成日期',
    },
    {
      prop: 'orgno',
      label: '部门编号',
    },
    {
      prop: 'orgname',
      label: '部门',
    },
    {
      prop: 'empno',
      label: '业务员编号',
    },
    {
      prop: 'empname',
      label: '业务员',
    },
  ]
}

export default new PayableModel()
