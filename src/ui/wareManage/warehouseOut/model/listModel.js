import { moneyFormat, dateFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '出口出库单查询'
  path = '/wareManage/warehouseOut/detail'
  primaryKey = 'wareHsId'
  objNo = 'wareHsNo'
  formConfigs = (instance) => {
    return [
      {
        label: '销售公司',
        prop: 'orgName1',
      },
      {
        label: '业务员',
        prop: 'employeeName',
      },
      {
        label: '客户名称',
        prop: 'custName',
      },
      {
        label: '销售合同号',
        prop: 'expNoticNo',
      },
      {
        label: '商品编码',
        prop: 'pdtVndNo',
      },
      {
        label: '商品名称',
        prop: 'pdtNameC',
      },
      {
        label: '制单日期',
        prop: 'wareDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.wareDateRange = [start, end]
          form.startWareDate = start
          form.endWareDate = end
        },
      },
      {
        label: '出库单号',
        prop: 'wareHsNo',
      },
      {
        label: '仓库名称',
        prop: 'wareLoc',
      },
      {
        label: '过账日期',
        prop: 'recieveDateRange',
        type: 'dateRange',
        confirm: (form, start, end, instance) => {
          form.recieveDateRange = [start, end]
          form.startRecieveDate = start
          form.endRecieveDate = end
        },
      },
      {
        label: '审批状态',
        prop: 'auditStatus',
        type: 'select',
        columns: Storage.get('enumList').auditStatus,
      },
      {
        label: '出库情况',
        prop: 'ckBj',
        type: 'select',
        columns: [
          { value: '未过账', label: '未过账' },
          { value: '部分过账', label: '部分过账' },
          { value: '全部过账', label: '全部过账' },
        ],
      },
      {
        label: 'SAP销售订单号',
        prop: 'oriSapVouNo',
      },
      {
        label: '销售类型',
        prop: 'contractNo',
      },
      {
        prop: 'wldh',
        label: '物流单号',
      },
      {
        prop: 'wLB',
        label: '物流公司',
      },
      {
        prop: 'zFWLGS',
        label: '备注',
      },
      {
        prop: 'groupId',
        label: '是否签收',
        type: 'select',
        columns: [
          {
            label: '未签收',
            value: 0,
          },
          {
            label: '签收',
            value: 1,
          },
        ],
      },
      {
        prop: 'deptId',
        label: '是否推送签收消息',
        type: 'select',
        columns: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
      {
        prop: 'employeeId',
        label: '是否推送物流信息',
        type: 'select',
        columns: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
    ]
  }
  lists = [
    {
      prop: 'wareHsNo',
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
      label: '客户名称',
      prop: 'custName',
      type: 'content',
    },
    {
      label: '销售合同号',
      prop: 'expNoticNo',
      type: 'content',
    },
    {
      label: '商品编码',
      prop: 'pdtVndNo',
      type: 'content',
    },
    {
      label: '商品名称',
      prop: 'pdtName',
      type: 'content',
    },
    {
      label: '制单日期',
      prop: 'wareDate',
      type: 'content',
    },
    {
      label: '出库单号',
      prop: 'wareHsNo',
      type: 'content',
    },
    {
      label: '仓库名称',
      prop: 'wareLoc',
      type: 'content',
    },
    {
      label: '过账日期',
      prop: 'recieveDate',
      type: 'content',
    },
    {
      label: '出库情况',
      prop: 'cFlagName',
      type: 'content',
    },
    {
      label: 'SAP销售订单号',
      prop: 'oriSapVouNo',
      type: 'content',
    },
    {
      label: '销售类型',
      prop: 'contractNo',
      type: 'content',
    },
    {
      label: '是否签收',
      prop: 'sfqs',
      type: 'content',
      // setDictionary: (item, prop) => {
      //   return (
      //     item[prop] &&
      //     [
      //       { value: 0, label: '未签收' },
      //       { value: 1, label: '签收' },
      //     ].filter(
      //       (iten) => iten.value == item[prop]
      //     )[0].label
      //   )
      // },
    },
    {
      label: '是否推送签收消息',
      prop: 'tsqsxxFlag',
      type: 'content',
      // setDictionary: (item, prop) => {
      //   return (
      //     item[prop] &&
      //     [
      //       { value: 0, label: '否' },
      //       { value: 1, label: '是' },
      //     ].filter(
      //       (iten) => iten.value == item[prop]
      //     )[0].label
      //   )
      // },
    },
    {
      label: '是否推送物流信息',
      prop: 'tswlxxFlag',
      type: 'content',
      // setDictionary: (item, prop) => {
      //   return (
      //     item[prop] &&
      //     [
      //       { value: 0, label: '否' },
      //       { value: 1, label: '是' },
      //     ].filter(
      //       (iten) => iten.value == item[prop]
      //     )[0].label
      //   )
      // },
    },
    {
      label: '业务员',
      prop1: 'orgName1',
      prop2: 'employeeName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
