import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/purchaseApply'

// 获取采购申请列表
export function getPurchaseApplyList(data) {
  return request({
    url: beseUrl + '/list',
    method: 'post',
    data,
  })
}

// 获取采购申请详情
export function getPurchaseApplyDetail(poNo) {
  return request({
    url: beseUrl + '/detail/' + poNo,
  })
}

export function savePurchaseApply(data) {
  return request({
    url: beseUrl + '/save',
    method: 'POST',
    data
  })
}

export function deletePurchaseApply(poNo) {
  return request({
    url: `${beseUrl}/delete/${poNo}`,
  })
}

// 关闭
export function close(poNo) {
  return request({
    url: `${beseUrl}/close/${poNo}`,
  })
}

// 取消关闭
export function unClose(poNo) {
  return request({
    url: `${beseUrl}/unClose/${poNo}`,
  })
}