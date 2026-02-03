import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '采购申请查询'
  path = '/internalTrade/purchaseApply/detail'
  primaryKey = 'poNo'
  objNo = 'poNo'
  poTypeNameList = [
    {
      label: '原材料、成品',
      value: 0,
    },
    {
      label: '日常五金配件',
      value: 1,
    },
    {
      label: '日常包材',
      value: 2,
    },
    {
      label: '日常试验耗材',
      value: 3,
    },
    {
      label: '日常设备',
      value: 4,
    },
    {
      label: '应急五金配件',
      value: 5,
    },
    {
      label: '应急设备',
      value: 6,
    },
    {
      label: '办公用品',
      value: 7,
    },
  ]
  formConfigs = (instance) => {
    return [
      {
        label: '采购申请单号',
        prop: 'poNo',
      },
      {
        label: '物料组',
        prop: 'pdtGroup',
      },
      {
        label: '商品名称',
        prop: 'pdtName',
      },
      {
        label: '商品编码',
        prop: 'pdtNo',
      },
      {
        label: '关闭状态',
        prop: 'poStatus',
        type: 'select',
        columns: [
          { label: '关闭', value: 'C1' },
          { label: '正常', value: 'U' },
        ],
      },
      {
        label: '制单日期',
        prop: 'poDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.poDateRange = [start, end]
          form.startPoDate = start
          form.endPoDate = end
        },
      },
      {
        label: '部门类型',
        prop: 'deptType',
        type: 'select',
        columns: [
          { label: '研究所', value: '研究所' },
          { label: '品管部', value: '品管部' },
          { label: '环保部', value: '环保部' },
          { label: '安全部', value: '安全部' },
          { label: '生产车间', value: '生产车间' },
          { label: '人事行政', value: '人事行政' },
          { label: 'IT部', value: 'IT部' },
          { label: '其他', value: '其他' },
        ],
      },
      {
        label: '采购类型',
        prop: 'poType',
        type: 'select',
        columns: [
          {
            label: '原材料、成品',
            value: 0,
          },
          { label: '日常五金配件', value: 1 },
          { label: '日常包材', value: 2 },
          { label: '日常试验耗材', value: 3 },
          { label: '日常设备', value: 4 },
          { label: '应急五金配件', value: 5 },
          { label: '应急设备', value: 6 },
          { label: '办公用品', value: 7 },
        ],
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
    ]
  }
  lists = [
    {
      prop: 'poNo',
      prop1: '',
      prop2: 'auditStatus',
      type: 'header',
      setDictionaryClass: (item) => {
        if (item === 'N') {
          return ' audit-bgc-red'
        } else if (item === 'UN') {
          return ' audit-bgc-red'
        } else if (item === 'Y') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-red'
        }
      },
      setDictionary: (prop) => {
        return filterDict(prop, 'auditStatus')
      },
    },
    {
      label: '物料组',
      prop: 'pdtGroup',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: '商品编码',
      prop: 'pdtNo',
      type: 'content',
    },
    {
      label: '关闭状态',
      prop: 'poStatusName',
      type: 'content',
    },
    {
      label: '采购类型',
      prop: 'poTypeName',
      type: 'content',
    },
    {
      label: '制单日期',
      prop: 'poDate',
      type: 'content',
    },
    {
      label: '采购数量',
      prop: 'quantity',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '采购合同制单数量',
      prop: 'poQty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '未购数量',
      prop: 'wgQty',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '制单人',
      prop1: '',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
