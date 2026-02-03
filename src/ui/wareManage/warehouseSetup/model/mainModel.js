import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      prop: 'wareLocNo',
      label: '编号',
    },
    {
      prop: 'sapCode',
      label: 'SAP编号',
    },
    {
      prop: 'wareLoc',
      label: '简称',
    },
    {
      prop: 'wareType',
      label: '仓库类型',
      type: 'select',
      columns: [
        { value: "本公司实物库", label: "本公司实物库" },
        { value: "非本公司实物库", label: "非本公司实物库" },
        { value: "虚拟库", label: "虚拟库" }
      ],
    },
    {
      prop: 'wareName',
      label: '名称',
      required: true,
      type: 'input',
    },
    {
      prop: 'custName',
      label: '所属往来',
      type: 'select',
      columns: Storage.get('orgCoList'),
      customFieldName: {
        value: 'orgNo',
        text: 'orgName',
      }
    },
    {
      prop: 'printName',
      label: '打印名称',
    },
    {
      prop: 'addr',
      label: '地址',
    },
    {
      prop: 'regCapital',
      label: '注册资本',
    },
    {
      prop: 'totalValue',
      label: '库存上限',
    },
    {
      prop: 'phone',
      label: '电话',
    },
    {
      prop: 'fax',
      label: '传真',
    },
    {
      prop: 'contact',
      label: '联系人',
    },
    {
      prop: 'state',
      label: '状态',
      type: 'select',
      columns: [
        { value: "0", label: "终止" },
        { value: "1", label: "启用" }
      ],
    },
    {
      prop: 'remark',
      label: '备注',
    },
  ]
}

export default new MainModel()
