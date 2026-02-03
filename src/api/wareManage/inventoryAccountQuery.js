import request from '@/utils/request'

export function getSTockAccountsList(data) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/sapRealTimeStock `,
    method: 'POST',
    data,
  })
}