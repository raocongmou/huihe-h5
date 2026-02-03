import request from '@/utils/request'

const beseUrl = '/api/ftcsp-erp/pdtCodeCt'

// 获取采购发票列表 
export function getPdtCodeCtList(data) {
  return request({
    url: beseUrl + '/list',
    method: 'post',
    data,
  })
}