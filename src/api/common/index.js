import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/basicData/currency'

// 取汇率
export function getExchangeRate(params) {
  return request({
    url: `${beseUrl}/getExchangeRate`,
    method: 'get',
    params,
  })
}
