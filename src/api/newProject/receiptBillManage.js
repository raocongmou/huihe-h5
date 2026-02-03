/*
 * @Author: wanzw
 * @Date: 2024-06-05 22:11:44
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-26 10:55:19
 * @Description:
 * @FilePath: \h5\src\api\newProject\receiptBillManage.js
 */
// 获取收款登记列表
import request from '@/utils/request'

export function getCollectionList(data) {
  return request({
    url: '/api/ftcsp-erp/recRegist/list',
    method: 'post',
    data,
  })
}

//获取收款登记详情
export function getRecRegistInfo(docEntry) {
  return request({
    url: `/api/ftcsp-erp/recRegist/info?docEntry=${docEntry}`,
  })
}

//保存领用 ftcsp-erp/recRegist/save
export function saveNeed(data) {
  return request({
    url: '/api/ftcsp-erp/recRegist/save',
    method: 'post',
    data,
  })
}
