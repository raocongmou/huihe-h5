import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/pdtResearch'

export function getPdtResearchList(data) {
  return request({
    url: `${baseUrl}/rpt`,
    method: 'post',
    data,
  })
}