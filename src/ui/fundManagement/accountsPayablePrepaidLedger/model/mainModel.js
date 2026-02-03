import { dateFormat } from '@/utils/format'
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoName',
    },
    {
      label: '往来公司编号',
      prop: 'vendorNo',
    },
    {
      prop: 'vendorName',
      label: '往来公司',
    },
    {
      prop: 'sapVendorNo',
      label: 'SAP供应商编号',
    },
    {
      prop: 'currency',
      label: '币种',
      type: 'select',
      options: Storage.get('enumList').currencyCode,
    },
    {
      prop: 'payable',
      label: ' 待结算金额',
      // label: ' 应付金额',
    },
    {
      prop: 'payable1',
      label: '待结算应付金额',
      // label: '待确认结算核销应付金额',
      labelWidth: '160'
    },
    {
      prop: 'prepay',
      label: '待转销金额',
      // label: '预付款',
    },
    {
      prop: 'prepay1',
      label: '待结算预付金额',
      // label: '待确认结算核销的预付金额',
      labelWidth: '170'
    },
    {
      prop: 'balance',
      label: '应付款余额',
      // label: '应付余额',
    },
  ]
}

export default new MainModel()
