import { dateFormat } from "@/utils/format"
import Storage from '@/utils/storage'

class MainModel {
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoName',
    },
    {
      label: '出口合同号',
      prop: 'orderNo',
    },
    {
      label: '制单日期',
      prop: 'orderDate',
    },
    {
      label: '部门名称',
      prop: 'orgName',
    },
    {
      label: '业务员',
      prop: 'employeeName',
    },
    {
      label: '客户',
      prop: 'coNameE',
    },
    {
      label: '审批状态',
      prop: 'auditStatusName',
    },
    {
      label: '贸易方式',
      prop: 'orderType',
    },
    {
      label: '合同类型',
      prop: 'refNoTitle1',
    },
    { 
      label: '签约日期',
      prop: 'signDate',
      formatter: (row) => {
        return dateFormat(row)
      }
    },
    {
      label: '签约地',
      prop: 'signSite',
    },
    {
      label: '运抵国/地区',
      prop: 'countryName',
    },
    {
      label: '币种',
      prop: 'currencyCode',
    },
    {
      label: '合同金额',
      prop: 'totalPrice',
    },
    {
      label: '原币折RMB汇率',
      prop: 'exchangerate',
    },
    {
      label: '人民币金额',
      prop: 'rmbTotalPrice',
    },
    {
      label: '销售类型',
      prop: 'refNoTitle3',
    },
    {
      label: '账期',
      prop: 'refNoTitle2',
    },
    {
      label: '价格条款',
      prop: 'dlvTerm',
    },
    {
      label: '价格口岸',
      prop: 'dlvPort',
    },
    {
      label: '付款方式',
      prop: 'payTerm',
    },
    {
      label: '付款期限',
      prop: 'expectDays',
    },
    {
      label: '装运港',
      prop: 'portShipping',
    },
    {
      label: '目的港',
      prop: 'portDesignation',
    },
    {
      label: '运输方式',
      prop: 'shipVia',
    },
    {
      label: '投保公司',
      prop: 'tbCom',
    },
    {
      label: '投保比例%',
      prop: 'tbjc',
    },
    {
      label: '投保费率(%)',
      prop: 'tbrate',
    },
    {
      label: '投保金额(CNY)',
      prop: 'tbamount',
    },
    {
      label: '投保费(CNY)',
      prop: 'tbfee',
    },
    {
      label: '执行状态',
      prop: 'status',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < Storage.get('enumList').orderStatus.length; i++) {
            const item = Storage.get('enumList').orderStatus[i]
            if( item.value === row || item.label === row) {
              return item.label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    {
      label: '合同所需单据(中文)',
      prop: 'docc',
    },
    {
      label: '合同所需单据(英文)',
      prop: 'doce',
    },
  ]
}

export default new MainModel()
