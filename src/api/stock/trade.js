import request from '@/utils/request'

// 查询股票交易订单列表
export function listOrder(query) {
  return request({
    url: '/bussiness/order/list',
    method: 'get',
    params: query
  })
}

// 查询股票交易订单详细
export function getOrder(id) {
  return request({
    url: '/bussiness/order/' + id,
    method: 'get'
  })
}

// 新增股票交易订单
export function addOrder(data) {
  return request({
    url: '/bussiness/order',
    method: 'post',
    data: data
  })
}

// 修改股票交易订单
export function updateOrder(data) {
  return request({
    url: '/bussiness/order',
    method: 'put',
    data: data
  })
}

// 删除股票交易订单
export function delOrder(id) {
  return request({
    url: '/bussiness/order/' + id,
    method: 'delete'
  })
}
