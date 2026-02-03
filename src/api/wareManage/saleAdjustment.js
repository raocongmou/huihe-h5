import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/imwareApe'

export function getImwareRpaList(data) {
  return request({ 
    url: `${beseUrl}/list`,
    method: 'POST',
    data,
  })
}

export function getImwareRpaInfo(rpaNo) {
  return request({
    url: `${beseUrl}/info?rpaNo=${rpaNo}`,
  })
}

export function getPdtListForRpa(data) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/pdtListForApe`,
    method: 'POST',
    data,
  })
}

// 保存
export function imwareRpaSave(data) {
  return request({
    url: `${beseUrl}/save`,
    method: 'POST',
    data,
  })
}

// 删除
export function imwareRpaDelete(rpaNo) {
  return request({
    url: `${beseUrl}/delete?rpaNo=${rpaNo}`,
  })
}