import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/pdtResearch'

export function getPdtResearchList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data,
  })
}

export function getPdtResearchInfo(docEntry) {
  return request({
    url: `${baseUrl}/PdtExperi?docEntry=${docEntry}`,
  })
}