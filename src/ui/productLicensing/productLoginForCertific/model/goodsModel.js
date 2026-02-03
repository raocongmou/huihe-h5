import Storage from '@/utils/storage'

class GoodsModel {
  formConfigs = [
    {
      prop: 'orgCoNo',
      label: '公司名称',
      type: 'select',
      columns: Storage.get('orgCoList'),
      customFieldName: {
        value: 'orgNo',
        text: 'orgName',
      },
    },
    {
      prop: 'prodName',
      label: '农药名称',
    },
    {
      prop: 'proddescript',
      label: '配比',
    },
    {
      prop: 'refno1',
      label: '剂型',
    },
    {
      prop: 'refno2',
      label: '农药类型',
    },
    {
      prop: 'refno3',
      label: '作物',
    },
    {
      prop: 'specification',
      label: '防治对象',
    },
    {
      prop: 'labeling',
      label: '毒性',
    },
    {
      prop: 'sizespec',
      label: '登记证号',
    },
    {
      prop: 'shipmentDate',
      label: '登记证有效期',
    },
    {
      prop: 'custNo',
      label: '生产许可证号',
    },
    {
      prop: 'issueDate',
      label: '生产许可证有效期',
    },
    {
      prop: 'packType',
      label: '标准证号',
    },
  ]
}

export default new GoodsModel()
