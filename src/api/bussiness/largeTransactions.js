import request from '@/utils/request'

// 查询大宗订单列表
export function listOrder(query) {
  return request({
    url: '/bussiness/order/list',
    method: 'get',
    params: query
  })
}

// 查询大宗订单详细
export function getOrder(id) {
  return request({
    url: '/bussiness/order/' + id,
    method: 'get'
  })
}

// 新增大宗订单
export function addOrder(data) {
  return request({
    url: '/bussiness/order',
    method: 'post',
    data: data
  })
}

// 修改大宗订单
export function updateOrder(data) {
  return request({
    url: '/bussiness/order',
    method: 'put',
    data: data
  })
}

// 删除大宗订单
export function delOrder(id) {
  return request({
    url: '/bussiness/order/' + id,
    method: 'delete'
  })
}
