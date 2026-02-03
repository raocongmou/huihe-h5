// /ftcsp-erp/pdtCertification/list

import request from '@/utils/request'

const baseUrl = '/api/ftcsp-erp/pdtCertification'

export function getPdtCertificationList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data,
  })
}

export function getpdtCertification(docEntry) {
  return request({
    url: `${baseUrl}/PdtLicen?docEntry=${docEntry}`,
  })
}