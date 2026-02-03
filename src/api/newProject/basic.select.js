import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/basicData/select'

export function getSelectBank(data) {
  return request({
    url: `${beseUrl}/bank`,
    method: 'POST',
    data,
  })
}

export function getPurchaseOrder(data) {
  return request({
    url: `${beseUrl}/productForPo`,
    method: 'POST',
    data,
  })
}

export function getCityName(params) {
  return request({
    url: `${beseUrl}/city?cityName=${params.cityName}`,
  })
}