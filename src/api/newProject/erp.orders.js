/*
 * @Author: wanzw
 * @Date: 2024-05-27 20:27:53
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-05 19:58:01
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.orders.js
 */
import request from '@/utils/request'

// 获取出口合同列表
export function getOrderList(data) {
  return request({
    url: '/api/ftcsp-erp/ieOrder/list',
    method: 'post',
    data,
  })
}

//获取出口合同详情
export function getOrderInfo(id) {
  return request({
    url: `/api/ftcsp-erp/ieOrder/info?docEntry=${id}`,
    method: 'get',
  })
}

export function sendSap(data) {
  return request({
    url: `/api/ftcsp-erp/common/sendSap`,
    method: 'post',
    data,
  })
}

// 撤销审批
export function cancelOa(data) {
  return request({
    url: `/api/ftcsp-erp/common/cancelOa`,
    method: 'post',
    data,
  })
}
