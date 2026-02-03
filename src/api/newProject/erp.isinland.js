/*
 * @Author: wanzw
 * @Date: 2024-05-07 20:54:03
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-25 16:58:21
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.isinland.js
 */
import request from '@/utils/request'

// 获取当前销售合同订单
export function getList(data) {
  return request({
    url: '/api/ftcsp-erp/inlandSale/list',
    method: 'post',
    data,
  })
}

//提交保存合同
export function addList(data) {
  return request({
    url: '/api/ftcsp-erp/inlandSale/save',
    method: 'post',
    data,
  })
}
// 获取合同的详情
export function getContractDetails(docEntry) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/info?docEntry=${docEntry}`,
    method: 'get',
  })
}

//删除合同 ftcsp-erp/inlandSale/delete?docEntry
export function deleteDocentry(id) {
  return request({
    url: '/api/ftcsp-erp/inlandSale/delete?docEntry=' + id,
  })
}
// 作废
export function suspend(docEntry) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/suspend?docEntry=${docEntry}`,
  })
}
// 取消作废
export function cancelSuspend(docEntry) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/active?docEntry=${docEntry}`,
  })
}

//提交审核 createOa
export function createOa(data) {
  return request({
    url: '/api/ftcsp-erp/common/createOa',
    method: 'post',
    data,
  })
}

//提交SPA
export function applySap(data) {}

//预览合同信息
export function report(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/report',
    method: 'post',
    data,
    responseType: 'blob',
  })
}

// 获取附件名称
export function annexText(id) {
  return request({
    url: `/api/ftcsp-erp/erpFile/reportTemplateList/${id}`,
    method: 'get',
  })
}

//预览附件信息
export function down(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/down',
    method: 'post',
    data,
    responseType: 'blob',
  })
}

//撤销审批 ftcsp-erp/common/cancelOa
export function getRevoke(data) {
  return request({
    url: '/api/ftcsp-erp/common/cancelOa',
    method: 'post',
    data,
  })
}

//合同作废
export function discard(id) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/suspend?docEntry=${id}`,
    method: 'get',
  })
}

//取消合同作废 ftcsp-erp/inlandSale/active?docEntry=5588
export function revokeCancel(id) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/active?docEntry=${id}`,
    method: 'get',
  })
}

// 终止
export function termination(docEntry) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/stop?docEntry=${docEntry}`,
  })
}

// 取消终止
export function cancelTermination(docEntry) {
  return request({
    url: `/api/ftcsp-erp/inlandSale/unStop?docEntry=${docEntry}`,
  })
}

//获取当前平台下的联系信息等
export function getCompanyInfo(id) {
  return request({
    url: `/api/ftcsp-erp/organization/company/contactInfo/${id}`,
    method: 'get',
  })
}
