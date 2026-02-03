import request from '@/utils/request'

export function getFilesList(data) {
  return request({
    url: `/api/ftcsp-erp/erpFile/list`,
    method: 'post',
    data,
  })
}

export function upload(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/upload',
    contentType: 'multipart/form-data',
    method: 'post',
    data,
  })
}

//删除附件
export function deleteFile(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/delete',
    method: 'post',
    data,
  })
}

// 保存文件
export function saveFiles(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/save',
    method: 'post',
    data,
  })
}

// 附件作废
export function cancelFile(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/cancel ',
    method: 'post',
    data,
  })
}

// 附件推送
export function sendWechatFile(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/sendWechatFile ',
    method: 'post',
    data,
  })
}

// 报表打印列表 /erpFile/reportTemplateList/${objectNo}
export function reportTemplateList(objectNo) {
  return request({
    url: `/api/ftcsp-erp/erpFile/reportTemplateList/${objectNo}`,
  })
}

// 报表打印
export function printReport(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/report',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
    },
    responseType: 'blob',
    method: 'post',
    data,
  })
}

// 文件下载
export function downloadFile(data) {
  return request({
    url: '/api/ftcsp-erp/erpFile/down',
    headers: {
      'Content-Type': 'application/json',
    },
    responseType: 'blob',
    method: 'post',
    data,
  })
}