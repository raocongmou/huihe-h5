import request from '@/utils/request'
// 获取出口单证回填
export function getInvoiceBackFillList(data) {
  return request({
    url: '/api/ftcsp-erp/invoiceBackFill/list',
    method: 'post',
    data,
  })
}

export function getInvoiceBackFillInfo(docEntry) {
  return request({
    url: '/api/ftcsp-erp/invoiceBackFill/info?docEntry=' + docEntry,
  })
}
