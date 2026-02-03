/*
 * @Author: wanzw
 * @Date: 2024-05-06 18:32:15
 * @LastEditors: wanzw
 * @LastEditTime: 2024-05-11 21:53:48
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.org.js
 */
import request from '@/utils/request'

// 获取公司平台下所有列表
export function listOrg() {
  return request({
    url: '/api/ftcsp-erp/organization/userOrgInfo?time=' + Date.now(),
    method: 'get',
  })
}

//获取公司下的业务员
export function employee(data) {
  return request({
    url: '/api/ftcsp-erp/basicData/select/employee',
    method: 'post',
    data,
  })
}
