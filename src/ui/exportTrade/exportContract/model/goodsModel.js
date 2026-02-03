import Storage from '@/utils/storage'

class GoodsModel {
  licensclassList = [
    { value: 'ZBYR', label: 'ZBYR 原材料销售' },
    { value: 'ZBCD', label: 'ZBCD 汇和出口销售' },
  ]
  goodsConfig = [
    {
      label: '销售类型',
      prop: 'licensclass',
      formatter: (row) => {
        if (row) {
          for (let i = 0; i < this.licensclassList.length; i++) {
            const item = this.licensclassList[i]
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
      label: '销售单价(CNY)',
      prop: 'unitpriceCny',
      type: 'fixed',
    },
    {
      label: '销售金额(CNY)',
      prop: 'subpriceCny',
      type: 'fixed',
    },
    {
      label: '商品编码',
      prop: 'pdtno1',
    },
    {
      label: '商品名称',
      prop: 'pdtnamec',
    },
    {
      label: '商品名称(英文)',
      prop: 'pdtnamee',
    },
    {
      label: '规格',
      prop: 'specificatione',
    },
    {
      label: '含量(%)',
      prop: 'hl',
      type: 'fixed',
    },
    {
      label: '销售单位',
      prop: 'uom',
    },
    {
      label: '销售单价',
      prop: 'unitprice',
      type: 'fixed',
    },
    {
      label: '销售数量',
      prop: 'quantity',
      type: 'fixed',
    },
    {
      label: '销售金额',
      prop: 'subprice',
      type: 'fixed',
    },
    {
      label: '工厂进价(CNY)',
      prop: 'unitstdcost',
      type: 'fixed',
    },
    {
      label: '毛利率%',
      prop: 'profitrate',
      type: 'fixed',
    },
    {
      label: '毛利',
      prop: 'ml',
      type: 'fixed',
    },
    {
      label: '所得税15%',
      prop: 'tax',
      type: 'fixed',
    },
    {
      label: '净利',
      prop: 'jl',
      type: 'fixed',
    },
    {
      label: '净利率%',
      prop: 'jll',
      type: 'fixed',
    },
    {
      label: '客户佣金',
      prop: 'yj',
      type: 'fixed',
    },
    {
      label: '客户佣金(CNY)',
      prop: 'yjrmb',
      type: 'fixed',
    },
    {
      label: '出口运费',
      prop: 'yf',
      type: 'fixed',
    },
    {
      label: '出口运费(CNY)',
      prop: 'yfrmb',
      type: 'fixed',
    },
    {
      label: '出口保险费',
      prop: 'bxf',
      type: 'fixed',
    },
    {
      label: '出口保险费(CNY)',
      prop: 'bxfrmb',
      type: 'fixed',
    },
    {
      label: '其他外币费用',
      prop: 'qtwb',
      type: 'fixed',
    },
    {
      label: '其他外币费用(CNY)',
      prop: 'qtwbrmb',
      type: 'fixed',
    },
    {
      label: '检测费(CNY)',
      prop: 'jcf',
      type: 'fixed',
    },
    {
      label: '登记证(CNY)',
      prop: 'djz',
      type: 'fixed',
    },
    {
      label: '装卸费(CNY)',
      prop: 'zxf',
      type: 'fixed',
    },
    {
      label: '包装费(CNY)',
      prop: 'bzf',
      type: 'fixed',
    },
    {
      label: '港杂费(CNY)',
      prop: 'gzf',
      type: 'fixed',
    },
    {
      label: '资金利率(%)',
      prop: 'lxll',
      type: 'fixed',
    },
    {
      label: '资金利息(CNY)',
      prop: 'lxlx',
      type: 'fixed',
    },
    {
      label: '其他费用(CNY)',
      prop: 'qt',
      type: 'fixed',
    },
    {
      label: '退税率(%)',
      prop: 'dtra',
      type: 'fixed',
    },
    {
      label: '出口退税(CNY)',
      prop: 'ts',
      type: 'fixed',
    },
  ]
}

export default new GoodsModel()
