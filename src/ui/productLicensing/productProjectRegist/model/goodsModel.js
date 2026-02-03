import Storage from '@/utils/storage'

class GoodsModel {
  formConfigs = [
    {
      prop: 'orgCoNo',
      label: '公司名称',
      // type: 'select',
      // columns: Storage.get('enumList').orgCoNo,
      // customFieldName: {
      //   value: 'orgCoNo',
      //   text: 'orgCoName',
      // },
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
      prop: 'feetotal',
      label: '总费用(万元)',
    },
    {
      prop: 'fee1',
      label: '第一年费用(万元)',
    },
    {
      prop: 'fee2',
      label: '第二年费用(万元)',
    },
    {
      prop: 'fee3',
      label: '第三年费用(万元)',
    },
    {
      prop: 'shipmentDate',
      label: '计划下证时间',
    },
    {
      prop: 'labeling',
      label: '可应用方向',
    },
  ]
}

export default new GoodsModel()
