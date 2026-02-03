import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/deliveryCost'

// 导入数据保存接口
export function deliveryCostSave(data) {
  return request({ 
    url: `${beseUrl}/save`,
    method: 'POST',
    data,
  })
}

// 列表接口
export function getDeliveryCostList(data) {
  return request({ 
    url: `${beseUrl}/list`,
    method: 'POST',
    data,
  })
}

// 删除
export function deleteDeliveryCost(docEntry) {
  return request({ 
    url: `${beseUrl}/delete?docEntry=${docEntry}`,
  })
}

// 详情
export function deliveryCostInfo(docEntry) {
  return request({ 
    url: `${beseUrl}/info?docEntry=${docEntry}`,
  })
}