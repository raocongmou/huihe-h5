import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/imSendBack'

export function getImSendBackList(data) {
  return request({ 
    url: `${beseUrl}/page`,
    method: 'POST',
    data,
  })
}

export function getImSendBackInfo(rpaNo) {
  return request({
    url: `${beseUrl}/info?rpaNo=${rpaNo}`,
  })
}

export function getGoodsDetail(data) {
  return request({
    url: `${beseUrl}/detail`,
    method: 'POST',
    data,
  })
}

// 保存
export function imSendBackSave(data) {
  return request({
    url: `${beseUrl}/insert`,
    method: 'POST',
    data,
  })
}

// 删除
export function imSendBackDelete(rpaNo) {
  return request({
    url: `${beseUrl}/delete?rpaNo=${rpaNo}`,
  })
}

// SAP单据关闭
export function closeSAPDocument(rpaNo) {
  return request({
    url: `${beseUrl}/sapCloseImSendBack?rpaNo=${rpaNo}`,
  })
}