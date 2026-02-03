// ftcsp-erp/invLock/list

import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/invLock'
// 获取出口单证回填
export function getInvLockList(data) {
  return request({
    url: `${beseUrl}/list`,
    method: 'post',
    data,
  })
}

// /api/ftcsp-erp/invLock/info?docEntry=579
export function getInvLockInfo(docEntry) {
  return request({
    url: `${beseUrl}/info?docEntry=${docEntry}`,
  })
}