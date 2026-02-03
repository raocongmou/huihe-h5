import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/saleAgreement'
/**
 *
 * 查业务单据的list
 * @param { *} data
 * @returns
 */
export function save(data) {
  return request({
    url: `${baseUrl}/save`,
    method: 'POST',
    data,
  })
}

export function getSaleAgreementList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'POST',
    data,
  })
}

export function getSaleAgreementInfo(docEntry) {
  return request({
    url: `${baseUrl}/info?docEntry=${docEntry}`,
  })
}

export function getPoStatus(params) {
  return request({
    url: `${baseUrl}/poStatus?oid=${params.oid}&docEntry=${params.docEntry}`,
  })
}

export function del(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
  })
}

// 合同作废
export function suspend(docEntry) {
  return request({
    url: `${baseUrl}/suspend?docEntry=${docEntry}`,
  })
}

// 合同取消作废
export function cancelSuspend(docEntry) {
  return request({
    url: `${baseUrl}/active?docEntry=${docEntry}`,
  })
}

// 终止
export function termination(docEntry) {
  return request({
    url: `${baseUrl}/stop?docEntry=${docEntry}`,
  })
}

// 取消终止
export function cancelTermination(docEntry) {
  return request({
    url: `${baseUrl}/unStop?docEntry=${docEntry}`,
  })
}
