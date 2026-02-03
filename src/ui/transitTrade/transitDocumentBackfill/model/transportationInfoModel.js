import Storage from '@/utils/storage'

class TransportationInfoModel {
  formConfigs = [
    {
      prop: 'shippfee',
      label: '预计运费',
    },
    {
      prop: 'shippfee1',
      label: '实际运费',
    },
    {
      prop: 'shippingNo',
      label: '运输号',
    },
    {
      prop: 'sealNo',
      label: '货柜号',
    },
    {
      prop: 'permissionNo',
      label: '铅封号',
    },
    {
      prop: 'preincidental',
      label: '许可证号',
    },
    {
      prop: 'shippline',
      label: '船运公司',
    },
    {
      prop: 'shippingDate',
      label: '实际开航日期',
    },
    {
      prop: 'blNo',
      label: '提单号',
    },
    {
      prop: 'issuedDate',
      label: '提单日期',
    },
    {
      prop: 'arriveDate',
      label: '预计到达日期',
    },
    {
      prop: 'shipper',
      label: '代理人',
    },
    {
      prop: 'invesselName',
      label: '运输备注',
    },
    {
      prop: 'transportNo',
      label: '外运编号',
    },
    {
      prop: 'makeoutunit',
      label: '开票单位',
    },
    {
      prop: 'preincidental',
      label: '预计运杂费(CNY)',
    },
    {
      prop: 'incidental',
      label: '运杂费(CNY)',
    },
    {
      prop: 'freightcoNo',
      label: '货运公司号',
    },
    {
      prop: 'insurNo',
      label: '保险单号',
    },
    {
      prop: 'estiminsurfee',
      label: '预计保费',
    },
    {
      prop: 'insurancerate',
      label: '保险率%',
    },
    {
      prop: 'shippfee',
      label: '投保金额',
    },
    {
      prop: 'insurplus',
      label: '投保加成%',
    },
    {
      prop: 'insurancefee',
      label: '实际保费',
    },
    {
      prop: 'insurcoName',
      label: '保险公司',
    },
  ]
}

export default new TransportationInfoModel()
