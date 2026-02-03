import request from '@/utils/request'
// 收汇水单-列表
export function getRemittanceList(data) {
  return request({
    url: '/api/ftcsp-erp/bankSlip/list',
    method: 'post',
    data,
  })
}

// 收汇水单-详情 recRegist/info
export function getBankSlipInfo(docEntry) {
  return request({
    url: '/api/ftcsp-erp/bankSlip/info?docEntry=' + docEntry,
  })
}

export function selectRefOrderNo(data) {
  return request({
    url: `/api/ftcsp-erp/bankSlip/selectRefOrderNo`,
    method: 'POST',
    data,
  })
}

export function save(data) {
  return request({
    url: `/api/ftcsp-erp/bankSlip/save`,
    method: 'POST',
    data,
  })
}