class InvoiceModel {
  matchFlagList = [
    { value: 0, label: '无需匹配' },
    { value: 1, label: '一致' },
    { value: 2, label: '不一致' },
  ]
  invoiceConfig = [
    {
      label: '名称',
      prop: 'itemName',
    },
    {
      label: '关单值',
      prop: 'itemvalue1',
    },
    {
      label: '发票值',
      prop: 'itemvalue2',
    },
    {
      label: '匹配',
      prop: 'matchFlag',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < this.matchFlagList.length; i++) {
            if( this.matchFlagList[i].value == row || this.matchFlagList[i].label == row) {
              return this.matchFlagList[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
  ]
}

export default new InvoiceModel()