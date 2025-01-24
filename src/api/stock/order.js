import request from '@/utils/request'

// 查询股票订单资产列表
export function listAsset(query) {
  return request({
    url: '/bussiness/asset/list',
    method: 'get',
    params: query
  })
}

// 查询股票订单资产详细
export function getAsset(id) {
  return request({
    url: '/bussiness/asset/' + id,
    method: 'get'
  })
}

// 新增股票订单资产
export function addAsset(data) {
  return request({
    url: '/bussiness/asset',
    method: 'post',
    data: data
  })
}

// 修改股票订单资产
export function updateAsset(data) {
  return request({
    url: '/bussiness/asset',
    method: 'put',
    data: data
  })
}

// 删除股票订单资产
export function delAsset(id) {
  return request({
    url: '/bussiness/asset/' + id,
    method: 'delete'
  })
}
