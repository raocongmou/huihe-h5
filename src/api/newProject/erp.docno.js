/*
 * @Author: wanzw
 * @Date: 2024-05-15 20:38:17
 * @LastEditors: wanzw
 * @LastEditTime: 2024-05-15 20:39:04
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.docno.js
 */
import request from '@/utils/request'
// 生成合同订单号
export function getDocNum(data) {
  return request({
    url: '/api/ftcsp-erp/common/generateOrderNo',
    method: 'post',
    data,
  })
}
