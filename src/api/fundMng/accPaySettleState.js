import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/paySettles'


// 保存
export function paySettlesSave(data) {
  return request({
    url: `${beseUrl}/save`,
    method: 'POST',
    data,
  })
}

export function paySettlesDelete(settleId) {
  return request({
    url: `${beseUrl}/delete?settleId=${settleId}`,
  })
}

export function getPaySettlesList(data) {
  return request({
    url: `${beseUrl}/list`,
    method: 'POST',
    data,
  })
}

export function getPaySettlesDetail(settleNo) {
  return request({
    url: `${beseUrl}/detail/${settleNo}`,
  })
}