import request from '@/utils/request'
// 获取出口报关单
export function getDecheadList(data) {
  return request({
    url: '/api/ftcsp-erp/dechead/list',
    method: 'post',
    data,
  })
}

export function getDecheadInfo(docEntry) {
  return request({
    url: '/api/ftcsp-erp/dechead/info?docEntry=' + docEntry,
  })
}
