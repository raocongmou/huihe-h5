import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/bank'

// 获取采购发票列表 
export function getBankList(data) {
  return request({
    url: beseUrl + '/list',
    method: 'post',
    data,
  })
}

export function getBankInfo(bankCode) {
  return request({
    url: `${beseUrl}/info?bankCode=${bankCode}`,
  })
}

export function saveBankInfo(data) {
  return request({
    url: `${beseUrl}/save`,
    method: 'POST',
    data,
  })
}