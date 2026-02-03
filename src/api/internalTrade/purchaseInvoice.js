import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/purchaseInvoice'

// 获取采购发票列表 
export function getPurchaseInvoiceList(data) {
  return request({
    url: beseUrl + '/list',
    method: 'post',
    data,
  })
}

// 获取采购发票详情
export function getPurchaseInvoiceDetail(poInvoiceNo) {
  return request({
    url: beseUrl + '/info?poInvoiceNo=' + poInvoiceNo,
  })
}

export function savePurchaseInvoice(data) {
  return request({
    url: beseUrl + '/save',
    method: 'POST',
    data
  })
}

export function deletePurchaseInvoice(isNo) {
  return request({
    url: `${beseUrl}/delete/${isNo}`,
  })
}