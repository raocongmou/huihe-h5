import request from '@/utils/request'

// 获取入库单列表
export function getWarehouseEntryList(data) {
  return request({
    url: '/api/ftcsp-erp/wareHouse/list',
    method: 'post',
    data,
  })
}

//查看入库单详情
export function getWarehouseEntryDetail(wareHsId) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/inInfo?wareHsId=${wareHsId}&objectNo=PM07`,
  })
}

export function wareHouseSelect(data) {
  return request({
    url: `/api/ftcsp-erp/wareHouseSelect/inGetOrder`,
    method: 'POST',
    data,
  })
}

// 保存
export function warehouseEntrySave(data) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/save`,
    method: 'POST',
    data,
  })
}

// 删除
export function warehouseEntryDelete(wareHsId) {
  return request({
    url: `/api/ftcsp-erp/wareHouse/delete?wareHsId=${wareHsId}&objectNo=PM07`,
  })
}