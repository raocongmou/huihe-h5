import storage from "@/utils/storage"

class MainModel {
  controldList = [
    { label: '是', value: 'Y' },
    { label: '否', value: 'N' },
  ]
  formConfigs = [
    {
      label: '平台公司',
      prop: 'orgCoName',
    },
    {
      label: '销售公司',
      prop: 'orgName1',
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
      label: '客户名称',
      prop: 'coNameE',
    },
    {
      label: '转口销售合同号',
      prop: 'orderNo',
    },
    {
      label: '客户合同号',
      prop: 'custRefNo',
    },
    {
      label: '合同类型',
      prop: 'refNoTitle1',
    },
    {
      label: '签约日期',
      prop: 'signDate',
    },
    {
      label: '签约地点',
      prop: 'signSite',
    },
    {
      label: '贸易方式',
      prop: 'orderType',
    },
    {
      label: '客户账期',
      prop: 'refNoTitle2',
    },
    {
      label: '价格条款',
      prop: 'dlvTerm',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < storage.get('enumList').dlvTerm.length; i++) {
            if( storage.get('enumList').dlvTerm[i].value === row || storage.get('enumList').dlvTerm[i].label === row) {
              return storage.get('enumList').dlvTerm[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    {
      label: '价格口岸',
      prop: 'dlvPort',
    },
    {
      label: '付款方式',
      prop: 'payTerm',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < storage.get('enumList').payTermE.length; i++) {
            if( storage.get('enumList').payTermE[i].value === row || storage.get('enumList').payTermE[i].label === row) {
              return storage.get('enumList').payTermE[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    {
      label: '付款期限',
      prop: 'expectDays',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < storage.get('enumList').expDay.length; i++) {
            if( storage.get('enumList').expDay[i].value === row || storage.get('enumList').expDay[i].label === row) {
              return storage.get('enumList').expDay[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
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
      label: '制单人',
      prop: 'empName',
    },
    {
      label: '制单日期',
      prop: 'orderDate',
    },
    {
      label: '币种',
      prop: 'currencyCode',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < storage.get('enumList').currencyCode.length; i++) {
            if( storage.get('enumList').currencyCode[i].value === row || storage.get('enumList').currencyCode[i].label === row) {
              return storage.get('enumList').currencyCode[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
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
      label: '审批状态',
      prop: 'auditStatusName',
    },
    {
      label: '运抵国',
      prop: 'countryName',
    },
    {
      label: '执行状态',
      prop: 'status',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < storage.get('enumList').orderStatus.length; i++) {
            if( storage.get('enumList').orderStatus[i].value === row || storage.get('enumList').orderStatus[i].label === row) {
              return storage.get('enumList').orderStatus[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    {
      label: '是否内部往来',
      prop: 'controld',
      formatter: (row) => {
        if (row) {
          for(let i = 0; i < this.controldList.length; i++) {
            if( this.controldList[i].value === row || this.controldList[i].label === row) {
              return this.controldList[i].label
            }
          }
          return row
        } else {
          return ''
        }
      }
    },
    {
      label: '内部往来名称',
      prop: 'controlc',
    },
  ]
}

export default new MainModel()
