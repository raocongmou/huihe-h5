/*
 * @Author: wanzw
 * @Date: 2024-06-03 19:39:48
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-10 21:14:19
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.document.js
 */
import request from '@/utils/request'

// 获取出口单证的信息
export function getList(data) {
  return request({
    url: '/api/ftcsp-erp/invoice/list',
    method: 'post',
    data,
  })
}

//获取出口单证的详情信息
export function getInfo(id) {
  return request({
    url: `/api/ftcsp-erp/invoice/info?docEntry=${id}`,
    method: 'get',
  })
}
