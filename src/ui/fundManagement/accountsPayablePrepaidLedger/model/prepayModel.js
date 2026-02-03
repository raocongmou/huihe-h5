class PrepayModel {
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
  prepayConfig = [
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
      prop: 'payitem',
      label: '付款项目',
    },
    {
      prop: 'orderno',
      label: '合同号',
    },
    {
      prop: 'amount',
      label: '预付款',
    },
    {
      prop: 'hxamount',
      label: '已核销预付款',
      // label: '核销金额',
    },
    {
      prop: 'hxamount1',
      label: '待结算预付金额',
      // label: '本次核销预付款',
      // label: '待确认结算核销金额',
    },
    {
      prop: 'balance',
      label: '未核销预付款',
      // label: '未核销金额',
    },
    {
      prop: 'hxflag',
      label: '核销完成标识',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < this.hxFlagList.length; i++) {
            const item = this.hxFlagList[i]
            if( item.value === row.trim() || item.label === row) {
              return item.label
            }
          }
          return row
        } else {
          return ''
        }
      }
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

export default new PrepayModel()