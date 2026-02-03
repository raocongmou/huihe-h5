class PamentItemsListModel {
  objectNoList = [
    {
      value: 'PM03',
      label: '销售合同',
    },
    {
      value: 'SM07',
      label: '出口合同',
    },
    {
      value: 'PM02',
      label: '采购合同',
    },
    {
      value: 'PM02A',
      label: '采购申请单',
    },
  ]
  pamentItemsListConfig = [
    // {
    //   label: '分类',
    //   prop: 'acctCode',
    // },
    {
      label: '付款项目',
      prop: 'payItem',
    },
    {
      label: '应付金额',
      prop: 'dueSum',
    },
    {
      label: '实付金额',
      prop: 'accSum',
    },
    {
      label: '单据类型',
      prop: 'objectNo',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < this.objectNoList.length; i++) {
            const item = this.objectNoList[i]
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
      label: '单据号',
      prop: 'invoicNo',
    },
    // {
    //   label: '预计付款方式',
    //   prop: 'payMode',
    // },
    // {
    //   label: '客户合同号',
    //   prop: 'refNo',
    // },
    // {
    //   label: '税票号',
    //   prop: 'fld3',
    // },
    // {
    //   label: '收款编号',
    //   prop: 'raNo',
    // },
    // {
    //   label: '收款日期',
    //   prop: 'recDate',
    // },
    // {
    //   label: '付款单据名称',
    //   prop: 'kndDoc',
    // },
    // {
    //   label: '付款单据号',
    //   prop: 'docNo',
    // },
    // {
    //   label: '备注',
    //   prop: 'remark',
    // },
  ]
}

export default new PamentItemsListModel()