/*
 * @Author: wanzw
 * @Date: 2024-06-13 15:00:31
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-13 15:01:57
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.creditLetter.js
 */
// 获取出口信用证列表
import request from '@/utils/request'
export function getCreditLetterList(data) {
  return request({
    url: '/api/ftcsp-erp/creditLetter/list',
    method: 'post',
    data,
  })
}

export function getCreditLetterDetail(docEntry) {
  return request({
    url: '/api/ftcsp-erp/creditLetter/info?docEntry=' + docEntry,
  })
}
