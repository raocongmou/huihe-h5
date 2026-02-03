import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/pdtProInfo'

export function getPdtProInfoList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data,
  })
}

export function getPdtProInfo(docEntry) {
  return request({
    url: `${baseUrl}/PdtProInfo?docEntry=${docEntry}`,
  })
}