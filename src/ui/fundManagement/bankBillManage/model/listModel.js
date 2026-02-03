import { moneyFormat } from '@/utils/format'
import { filterDict } from '@/utils/dict'
import Storage from '@/utils/storage'

class ListModel {
  title = '收汇水单领用查询'
  path = '/fundManagement/bankBillManage/detail'
  primaryKey = 'pkId'
  objNo = 'settlementNo'
  formConfigs = (instance) => {
    return [
      {
        label: '平台公司',
        prop: 'orgCoNo',
        type: 'select',
        columns: Storage.get('orgCoList'),
        customFieldName: {
          value: 'orgNo',
          text: 'orgName',
        },
      },
      {
        label: '收汇类型',
        prop: 'recType',
        type: 'select',
        columns: Storage.get('enumList').settleType,
      },
      {
        prop: 'settlementNo',
        label: '收汇单号',
      },
      { 
        prop: 'cmpId',
        label: '付款单位',
      },
      {
        prop: 'currencyCode',
        label: '币种',
      },
      {
        prop: 'startSettlementMoneySd',
        label: '收汇金额起始',
      },
      {
        prop: 'endSettlementMoneySd',
        label: '收汇金额截止',
      },
      {
        prop: 'settlementBank',
        label: '收款行',
      },
      {
        prop: 'startInputDate',
        label: '制单起始日期',
        type: 'date',
      },
      {
        prop: 'endInputDate',
        label: '制单截止日期',
        type: 'date',
      },
      {
        prop: 'startSettlementDate',
        label: '结汇起始日期',
        type: 'date',
      },
      {
        prop: 'endSettlementDate',
        label: '结汇截止日期',
        type: 'date',
      },
      {
        prop: 'empName',
        label: '经手人',
      },
    ]
  }
  lists = [
    {
      prop: 'settlementNo',
      prop1: '',
      prop2: 'sapType',
      type: 'header',
      setDictionaryClass: (item, prop) => {
        if (item == '成功') {
          return ' audit-bgc-blue'
        } else {
          return ' audit-bgc-white'
        } 
      },
      setDictionary: (prop) => {
        console.log('prop', prop);
        
        return [
          { value: '成功', label: '成功' },
          { value: '', label: '空值' },
          { value: null, label: '空值' },
          { value: undefined, label: '空值' },
        ].find((item) => item.value == prop).label
      },
    },
    // {
    //   prop: 'settlementNo',
    //   prop1: '',
    //   prop2: 'control2',
    //   type: 'header',
    //   setDictionaryClass: (item, prop) => {
    //     if (item === 80) {
    //       return ' audit-bgc-blue'
    //     } else {
    //       return ' audit-bgc-red'
    //     } 
    //   },
    //   setDictionary: (prop) => {
    //     return [
    //       { value: 0, label: '未制证' },
    //       { value: 1, label: '公司预收' },
    //       { value: 20, label: '未制证提交' },
    //       { value: 21, label: '公司预收提交' },
    //       { value: 22, label: '撤销提交' },
    //       { value: 30, label: '业务员预收' },
    //       { value: 32, label: '预收转销' },
    //       { value: 33, label: '预收转销提交' },
    //       { value: 80, label: '制证完成' },
    //     ].find((item) => item.value === prop)?.label
    //   },
    // },
    {
      label: '付款公司',
      prop: 'cmpId',
      type: 'content',
    },
    {
      label: '收汇类型',
      prop: 'recType',
      type: 'content',
    },
    {
      label: '水单币种',
      prop: 'currencyCodeSd',
      type: 'content',
    },
    {
      label: '汇率(原币对本位币)',
      prop: 'exchangeRateSd',
      type: 'content',
    },
    {
      label: '应收汇金额',
      prop: 'totalMoneySd',
      type: 'content',
      setDictionary: (item, prop) => {
        return moneyFormat(item[prop])
      },
    },
    {
      label: '经办人',
      prop1: '',
      prop2: 'empName',
      type: 'footer',
    },
  ]
}

export default new ListModel()
