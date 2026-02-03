import { moneyFormat, dateFormat } from '@/utils/format'

class ListModel {
  title = '仓库设置查询'
  path = '/wareManage/warehouseSetup/detail'
  primaryKey = 'wareLocNo'
  formConfigs = (instance) => {
    return [
      {
        prop: 'wareLocNo',
        label: '仓库编号',
      },
      {
        prop: 'wareLoc',
        label: '仓库简称',
      },
      {
        prop: 'wareName',
        label: '仓库名称',
      },
      {
        prop: 'sapCode',
        label: 'SAP编号',
      },
      {
        prop: 'wareType',
        label: '仓库类型',
      },
      {
        prop: 'custName',
        label: '所属往来',
      },
    ]
  }
  lists = [
    {
      label: '仓库编号',
      prop: 'wareLocNo',
      type: 'content',
    },
    {
      label: '仓库SAP编号',
      prop: 'sapCode',
      type: 'content',
    },
    {
      label: '仓库简称',
      prop: 'wareLoc',
      type: 'content',
    },
    {
      label: '仓库类型',
      prop: 'wareType',
      type: 'content',
    },
    {
      label: '仓库名称',
      prop: 'wareName',
      type: 'content',
    },
    {
      label: '所属往来',
      prop: 'custName',
      type: 'content',
    },
    {
      label: '注册资本',
      prop: 'regCapital',
      type: 'content',
    },
    {
      label: '状态',
      prop: 'state',
      type: 'content',
    },
    // {
    //   label: '电话',
    //   prop: 'phone',
    //   type: 'content',
    // },
    // {
    //   label: '传真',
    //   prop: 'fax',
    //   type: 'content',
    // },
    // {
    //   label: '联系人',
    //   prop: 'contact',
    //   type: 'content',
    // },
  ]
}

export default new ListModel()
