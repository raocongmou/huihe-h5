import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '库存帐查询'
  primaryKey = 'rpaNo'
  objNo = 'rpaNo'
  formConfigs = (instance) => {
    return [
      {
        prop: 'maktx',
        label: '商品名称',
      },
      {
        prop: 'matnr',
        label: '商品编码',
      },
      {
        prop: 'lgobe',
        label: '库位名称',
      },
      {
        prop: 'wgbez',
        label: '物料组',
      },
    ]
  }
  lists = [
    {
      label: '物料号',
      prop: 'matnr',
      type: 'content',
    },
    {
      label: '物料描述',
      prop: 'maktx',
      type: 'content',
    },
    {
      label: '证件名称',
      prop: 'zzjmc',
      type: 'content',
    },
    {
      label: '工厂',
      prop: 'werks',
      type: 'content',
    },
    {
      label: '库存地点',
      prop: 'lgort',
      type: 'content',
    },
    {
      label: '库位名称',
      prop: 'lgobe',
      type: 'content',
    },
    {
      label: '批号',
      prop: 'charg',
      type: 'content',
    },
    {
      label: '含量',
      prop: 'wawrt',
      type: 'content',
    },
    {
      label: '标准价格',
      prop: 'stprs',
      type: 'content',
    },
    {
      label: '库存价值',
      prop: 'salk3',
      type: 'content',
    },
    {
      label: '物料组',
      prop: 'matkl',
      type: 'content',
    },
    {
      label: '物料组描述',
      prop: 'wgbez',
      type: 'content',
    },
    // {
    //   label: '供应商',
    //   prop: 'lifnr',
    //   type: 'content',
    // },
    // {
    //   label: '供应商名称',
    //   prop: 'name1',
    //   type: 'content',
    // },
  ]
}

export default new ListModel()
