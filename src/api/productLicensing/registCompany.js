import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/pdtRegCompany'

export function getPdtRegCompanyList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data,
  })
}

export function getPdtRegCompanyInfo(docEntry) {
  return request({
    url: `${baseUrl}/PdtCom?docEntry=${docEntry}`,
  })
}