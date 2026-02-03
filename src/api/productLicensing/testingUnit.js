import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/researchCompany'

export function getResearchCompanyList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data,
  })
}

export function getResearchCompanyInfo(docEntry) {
  return request({
    url: `${baseUrl}/PdtSy?docEntry=${docEntry}`,
  })
}