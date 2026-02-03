class PaymentItemListModel {
  paymentItemListConfig = [
    {
      label: '项目',
      prop: 'itemType',
    },
    {
      label: '收款金额',
      prop: 'amntFeeSum',
    },
    {
      label: '业务单据',
      prop: 'impNoticNo',
    },
    {
      label: '业务员',
      prop: 'employeeName',
    },
    {
      label: '部门',
      prop: 'orgName',
    },
    {
      label: '领用人',
      prop: 'empName',
    },
    {
      label: '备注',
      prop: 'commentC',
    },
    {
      label: 'SAP凭证号',
      prop: 'sapOrderNo',
    },
    {
      label: 'SAP会计年度',
      prop: 'sapYear',
    },
  ]
}

export default new PaymentItemListModel()