export default class PrepayModel {
  static #hxTypeList = [
    {
      value: 'payable',
      label: '应付款',
    },
    {
      value: 'prepay',
      label: '预付款',
    },
  ]
  static prepayConfig = [
    {
      prop: 'hxType',
      label: '核销类型',
      formatter: (row) => {
        if (row) {
          for (let i = 0; i < PrepayModel.#hxTypeList.length; i++) {
            const item = PrepayModel.#hxTypeList[i]
            if (item.value === row.trim() || item.label === row) {
              return item.label
            }
          }
          return row
        } else {
          return ''
        }
      },
    },
    {
      prop: 'hxAmount',
      label: '核销金额',
    },
    {
      prop: 'objectNo',
      label: '单据编号',
    },
    {
      prop: 'docNo',
      label: '单据号',
    },
    {
      prop: 'docId',
      label: '单据ID',
    },
    {
      prop: 'docType',
      label: '单据类型',
    },
    {
      prop: 'currency',
      label: '币种',
    },
  ]
}
