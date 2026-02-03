import request from '@/utils/request'
//获取客户列表
export function getVendor(data) {
  return request({
    url: '/api/ftcsp-erp/basicData/select/vendor',
    method: 'post',
    data,
  })
}

//获取往来单位申请信息
export function getUnitList(data) {
  return request({
    url: '/api/ftcsp-erp/vendor/list',
    method: 'post',
    data,
  })
}

//获取往来单位详情
export function vendorApplyInfo(docNo) {
  return request({
    url: `/api/ftcsp-erp/vendor/vendorApplyInfo?docNo=${docNo}`,
  })
}

//新增申请
export function addVendorApply(data) {
  return request({
    url: '/api/ftcsp-erp/vendor/vendorApplySave',
    method: 'POST',
    data,
  })
}

//删除申请
export function deleteVendor(id) {
  return request({
    url: `/api/ftcsp-erp/vendor/delete?docEntry=${id}`,
  })
}

//申请审批
export function createOa(data) {
  return request({
    url: `/api/ftcsp-erp/common/createOa`,
    method: 'post',
    data,
  })
}

//提交SAP ftcsp-erp/common/sendSap
export function setSAP(data) {
  return request({
    url: `/api/ftcsp-erp/common/sendSap`,
    method: 'post',
    data,
  })
}

//撤销审批
export function revokeApproval(data) {
  return request({
    url: `/api/ftcsp-erp/common/cancelOa`,
    method: 'post',
    data,
  })
}

//作废
export function cancelSapVendorKs(vendorNo) {
  return request({
    url: `/api/ftcsp-erp/vendor/cancelSapVendorKs/${vendorNo}`,
  })
}

// 获取资料详情
export function getVendorInfo(vendorNo) {
  return request({
    url: `/api/ftcsp-erp/vendor/vendorInfo?vendorNo=` + vendorNo,
  })
}
