import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/vendorAmtAccount/pay'

// 列表接口
export function getPayList(data) {
  return request({ 
    url: `${beseUrl}/list`,
    method: 'POST',
    data,
  })
}

// 详情接口
export function getPayDetailByAccountId(accountId) {
  return request({ 
    url: `${beseUrl}/detail/${accountId}`,
  })
}