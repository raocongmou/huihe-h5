/*
 * @Author: wanzw
 * @Date: 2024-05-30 21:12:10
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-22 11:08:15
 * @Description:
 * @FilePath: \h5\src\api\newProject\erp.warehouse.js
 */
import request from '@/utils/request'

// 获取出库单列表
export function getOutboundList(data) {
  return request({
    url: '/api/ftcsp-erp/wareHouse/list',
    method: 'post',
    data,
  })
}

//查看出库单详情
export function getWareHsId(id) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/outInfo?wareHsId=${id}&objectNo=PM08`,
    method: 'get',
  })
}

// 选择仓库
export function wareHouseLocList(data) {
  return request({
    url: '/api/ftcsp-erp/wareHouseLoc/list',
    method: 'post',
    data,
  })
}

//获取合同号 api/ftcsp-erp/wareHouseSelect/outGetOrder
export function outGetOrder(data) {
  return request({
    url: '/api/ftcsp-erp/wareHouseSelect/outGetOrder',
    method: 'post',
    data,
  })
}

//删除出库单
export function deleteList(wareHsId, objectNo) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/delete?wareHsId=${wareHsId}&objectNo=${objectNo}`,
    method: 'get',
  })
}

//提交审批
export function submitAPP(data) {
  return request({
    url: '/api/ftcsp-erp/common/createOa',
    method: 'post',
    data,
  })
}

//创建出库单
export function save(data) {
  return request({
    url: '/api/ftcsp-erp/wareHouse/save',
    method: 'post',
    data,
  })
}

//撤销审批
export function cancelOa(data) {
  return request({
    url: '/api/ftcsp-erp/common/cancelOa',
    method: 'post',
    data,
  })
}

//选择上下游商品

// 撤销SAP
export function cancelSap(wareHsId) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/stopOutSap?wareHsId=${wareHsId}`,
  })
}

// 提交SAP
export function sendSap(data) {
  return request({
    url: `/api/ftcsp-erp/common/sendSap`,
    method: 'post',
    data,
  })
}

// 物流轨迹
export function getKuaidi100(wareHsId, logisticsId) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/kuaidi100?wareHsId=${wareHsId}&logisticsId=${logisticsId}`,
  })
}
