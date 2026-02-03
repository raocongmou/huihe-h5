import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/imAdjustPrice'

export function getImAdjustPriceList(data) {
  return request({ 
    url: `${beseUrl}/page`,
    method: 'POST',
    data,
  })
}

export function getImAdjustPriceInfo(rpaNo) {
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
export function imAdjustPriceSave(data) {
  return request({
    url: `${beseUrl}/insert`,
    method: 'POST',
    data,
  })
}

// 删除
export function imAdjustPriceDelete(rpaNo) {
  return request({
    url: `${beseUrl}/delete?rpaNo=${rpaNo}`,
  })
}

// SAP单据关闭
export function closeSAPDocument(rpaNo) {
  return request({
    url: `${beseUrl}/sapCloseImAdjustPrice?rpaNo=${rpaNo}`,
  })
}