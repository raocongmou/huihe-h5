import request from '@/utils/request'

// 获取采购合同列表
export function getList(data) {
  return request({
    url: '/api/ftcsp-erp/purchaseOrder/list',
    method: 'post',
    data,
  })
}

// 获取采购合同详情
export function getDetail(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/info?docEntry=${docEntry}`,
  })
}

// 采购合同保存
export function purchaseOrderSave(data) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/save`,
    method: 'post',
    data,
  })
}

// 采购合同删除
export function purchaseOrderDelete(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/delete?docEntry=${docEntry}`,
  })
}

// 采购合同合同作废
export function suspend(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/suspend?docEntry=${docEntry}`,
  })
}

// 采购合同合同取消作废
export function cancelSuspend(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/active?docEntry=${docEntry}`,
  })
}

// 采购合同终止
export function termination(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/stop?docEntry=${docEntry}`,
  })
}

// 采购合同取消终止
export function cancelTermination(docEntry) {
  return request({
    url: `/api/ftcsp-erp/purchaseOrder/unStop?docEntry=${docEntry}`,
  })
}
