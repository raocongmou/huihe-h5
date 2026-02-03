import { dateFormat } from "@/utils/format"
import Storage from '@/utils/storage'

class MainModel {
  payModeList = [
    { value: 'T/T', label: '电汇' },
    { value: '银行承兑汇票', label: '银行承兑汇票' },
    { value: '银行承兑汇票转让', label: '银行承兑汇票转让' },
    { value: '商业承兑汇票', label: '商业承兑汇票' },
    { value: '商业承兑汇票转让', label: '商业承兑汇票转让' },
  ]
  payTypeList = [
    { value: '到票支付', label: '到票支付' },
    { value: '预付款', label: '预付款' },
    { value: '前期发票支付', label: '前期发票支付' },
  ]
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoNo',
      formatter: (row) => {
        console.log('row', row);
        
        if(row) {
          for(let i = 0; i < Storage.get('orgCoList').length; i++) {
            const item = Storage.get('orgCoList')[i]
            if( item.orgNo === row || item.orgName === row) {
              return item.orgName
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    { 
      label: '业务部门',
      prop: 'orgName',
    },
    { 
      label: '业务员',
      prop: 'employeeName',
    },
    { 
      label: '付款单号',
      prop: 'payNo',
    },
    { 
      label: '制单日期',
      prop: 'billDate',
    },
    { 
      label: '应付日期',
      prop: 'duePayDate',
    },
    { 
      label: '付款方式',
      prop: 'payMode',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < this.payModeList.length; i++) {
            const item = this.payModeList[i]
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
      label: '付款类型',
      prop: 'payType',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < this.payTypeList.length; i++) {
            const item = this.payTypeList[i]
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
      label: '应付金额',
      prop: 'dueAmount',
    },
    { 
      label: '实付金额',
      prop: 'amount',
    },
    { 
      label: '收款单位',
      prop: 'rcvCoName',
    },
    { 
      label: '开户行',
      prop: 'bankName',
    },
    { 
      label: '账号',
      prop: 'accountNo',
    },
    { 
      label: '审批状态',
      prop: 'auditStatus',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < Storage.get('enumList').auditStatus.length; i++) {
            const item = Storage.get('enumList').auditStatus[i]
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
      label: '紧急程度',
      prop: 'reltvContrNo',
    },
    { 
      label: '币别',
      prop: 'currencyCode',
      formatter: (row) => {
        if(row) {
          for(let i = 0; i < Storage.get('enumList').currencyCode.length; i++) {
            const item = Storage.get('enumList').currencyCode[i]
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
      label: 'CNY汇率',
      prop: 'exchRate',
    },
    { 
      label: '本位币金额',
      prop: 'dueAmountS',
    },
    { 
      label: '联行号',
      prop: 'drawbackNo',
    },
    { 
      label: '制单人',
      prop: 'empName',
    },
    { 
      label: '备注',
      prop: 'remark',
    },
    { 
      label: 'SAP接口状态',
      prop: 'sapType',
    },
    { 
      label: 'SAP付款编号',
      prop: 'sapOrderNo',
    },
    { 
      label: 'SAP创建日期',
      prop: 'sapCreateDate',
    },
    { 
      label: 'OA流程ID',
      prop: 'oaRequestId',
    },
  ]
}

export default new MainModel()
