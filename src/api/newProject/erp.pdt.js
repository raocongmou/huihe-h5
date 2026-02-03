/*
 * @Author: wanzw
 * @Date: 2024-05-13 22:14:34
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-20 22:56:29
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.pdt.js
 */
import request from '@/utils/request'
// 获取商品列表
export function getProduct(data) {
  return request({
    url: '/api/ftcsp-erp/basicData/select/product',
    method: 'post',
    data,
  })
}

//获取商品
export function productList(data) {
  return request({
    url: '/api/ftcsp-erp/product/list',
    method: 'post',
    data,
  })
}

//获取商品详情信息
export function getProductInfo(id) {
  return request({
    url: `/api/ftcsp-erp/product/info/${id}`,
    method: 'get',
  })
}
