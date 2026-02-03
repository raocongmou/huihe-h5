class ProductModel {
  matchFlagList = [
    { value: 0, label: '无需匹配' },
    { value: 1, label: '一致' },
    { value: 2, label: '有差异' },
  ]
  productConfig = [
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
    {
      label: '项号',
      prop: 'g_no',
    },
    {
      label: '关单HSCODE',
      prop: 'code_ts',
    },
    {
      label: '发票HSCODE',
      prop: 'hsCode',
    },
    {
      label: '关单品名',
      prop: 'g_Name',
    },
    {
      label: '发票品名',
      prop: 'spName_inv',
    },
    {
      label: '关单金额',
      prop: 'decl_total',
    },
    {
      label: '发票金额',
      prop: 'inv_total',
    },
    {
      label: '申报单位',
      prop: 'g_units',
    },
    {
      label: '申报重量',
      prop: 'g_qty',
    },
    {
      label: '第一计量单位',
      prop: 'unit_1s',
    },
    {
      label: '第一计量数量',
      prop: 'qty_1',
    },
    {
      label: '第二计量单位',
      prop: 'unit_2s',
    },
    {
      label: '第二计量数量',
      prop: 'qty_2',
    },
    {
      label: '发票销售单位',
      prop: 'unit_inv',
    },
    {
      label: '发票销售数量',
      prop: 'qty_inv',
    },
    {
      label: '发票重量单位',
      prop: 'weightunits_inv',
    },
    {
      label: '发票数量',
      prop: 'netweight_inv',
    },
    {
      label: '关单申报要素',
      prop: 'gmodel',
    },
    {
      label: '发票申报要素',
      prop: 'gmodel_inv',
    },
    {
      label: '关单境内货源地',
      prop: 'origin_source',
    },
    {
      label: '发票境内货源地',
      prop: 'origin_source_inv',
    },
  ]
}

export default new ProductModel()