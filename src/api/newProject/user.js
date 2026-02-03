/*
 * @Author: wanzw
 * @Date: 2024-05-06 15:45:25
 * @LastEditors: wanzw
 * @LastEditTime: 2024-05-10 20:34:20
 * @Description:
 * @FilePath: \h5\src\api\newProject\user.js
 */

import request from '@/utils/request'

// 获取加密
export function getPublicKey() {
  const time = new Date()
  return request({
    url: '/api/ftcsp-uaa/pub/publicKey?time=' + time,
    method: 'get',
  })
}

//登录
export function login(data) {
  return request({
    url: '/api/ftcsp-uaa/user/login',
    method: 'POST',
    data,
  })
}

//获取用户信息
export function getUserInfo() {
  return request({
    url: '/api/ftcsp-uaa/user/info',
    method: 'get',
  })
}

//切换公司
export function updateUserDefaultInfo(data) {
  return request({
    url: '/api/ftcsp-erp/organization/userUpdateDefaultOrg',
    method: 'post',
    data,
  })
}

// 获取菜单信息
export function userMenuList() {
  return request({
    url: '/api/ftcsp-uaa/menu/userMenuList',
    method: 'get',
  })
}

//获取类型(销售类型，货币类型等)
export function enumList() {
  return request({
    url: '/api/ftcsp-erp/basicData/select/enumList',
    method: 'get',
  })
}
