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
        if(row) {
          for(let i = 0; i < this.licensclassList.length; i++) {
            const item = this.licensclassList[i]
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
      label: '销售单价(CNY)',
      prop: 'unitpriceCny',
    },
    {
      label: '销售金额(CNY)',
      prop: 'subpriceCny',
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
    },
    {
      label: '销售单位',
      prop: 'uom',
    },
    {
      label: '销售单价',
      prop: 'unitprice',
    },
    {
      label: '销售数量',
      prop: 'quantity',
    },
    {
      label: '销售金额',
      prop: 'subprice',
    },
    {
      label: '工厂进价(CNY)',
      prop: 'unitstdcost',
    },
    {
      label: '毛利率%',
      prop: 'profitrate',
    },
    {
      label: '毛利',
      prop: 'ml',
    },
    {
      label: '所得税15%',
      prop: 'tax',
    },
    {
      label: '净利',
      prop: 'jl',
    },
    {
      label: '净利率%',
      prop: 'jll',
    },
    {
      label: '客户佣金',
      prop: 'yj',
    },
    {
      label: '客户佣金(CNY)',
      prop: 'yjrmb',
    },
    {
      label: '出口运费',
      prop: 'yf',
    },
    {
      label: '出口运费(CNY)',
      prop: 'yfrmb',
    },
    {
      label: '出口保险费',
      prop: 'bxf',
    },
    {
      label: '出口保险费(CNY)',
      prop: 'bxfrmb',
    },
    {
      label: '其他外币费用',
      prop: 'qtwb',
    },
    {
      label: '其他外币费用(CNY)',
      prop: 'qtwbrmb',
    },
    {
      label: '检测费(CNY)',
      prop: 'jcf',
    },
    {
      label: '登记证(CNY)',
      prop: 'djz',
    },
    {
      label: '装卸费(CNY)',
      prop: 'zxf',
    },
    {
      label: '包装费(CNY)',
      prop: 'bzf',
    },
    {
      label: '港杂费(CNY)',
      prop: 'gzf',
    },
    {
      label: '资金利率(%)',
      prop: 'lxll',
    },
    {
      label: '资金利息(CNY)',
      prop: 'lxlx',
    },
    {
      label: '其他费用(CNY)',
      prop: 'qt',
    },
    {
      label: '退税率%',
      prop: 'dtra',
    },
    {
      label: '出口退税(CNY)',
      prop: 'ts',
    },
  ]
}

export default new GoodsModel()