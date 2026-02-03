import reuqest from '@/utils/request'

export function getPaymentList(data) {
  return reuqest({
    url: '/api/ftcsp-erp/payment/list',
    method: 'post',
    data
  })
}

export function getPaymentDetail(docEntry) {
  return reuqest({
    url: '/api/ftcsp-erp/payment/info?docEntry=' + docEntry,
  })
}