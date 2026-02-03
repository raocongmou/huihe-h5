import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/isInvoice'

// 获取采购发票列表 
export function getInlandsaleVatList(data) {
  return request({
    url: beseUrl + '/list',
    method: 'post',
    data,
  })
}

// 获取采购发票详情
export function getInlandsaleVatDetail(isInvoiceNo) {
  return request({
    url: beseUrl + '/info?isInvoiceNo=' + isInvoiceNo,
  })
}

export function saveInlandsaleVat(data) {
  return request({
    url: beseUrl + '/save',
    method: 'POST',
    data
  })
}

export function deleteInlandsaleVat(isInvoiceNo) {
  return request({
    url: `${beseUrl}/delete/${isInvoiceNo}`,
  })
}