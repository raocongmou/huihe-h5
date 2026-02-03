import request from '@/utils/request'

export function getPdtProInfoList(data) {
  return request({
    url: `/api/ftcsp-erp/pdtProInfo/total`,
    method: 'post',
    data,
  })
}


export function getCompanyList(params) {
  return request({
    url: `/api/ftcsp-erp/organization/company/list`,
    params,
  })
}