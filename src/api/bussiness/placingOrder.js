import request from '@/utils/request'

// 审核订单
export function editPlacing_order(data) {
  return request({
    url: '/bussiness/apply_order/editPlacing',
    method: 'post',
    data: data
  })
}
// 认缴订单
export function payForOrder_order(data) {
  return request({
    url: '/bussiness/apply_order/payForOrder',
    method: 'post',
    data: data
  })
}

// 查询apply_order列表
export function listApply_order(query) {
  return request({
    url: '/bussiness/apply_order/list',
    method: 'get',
    params: query
  })
}
// 查询apply_order详细
export function getApply_order(id) {
  return request({
    url: '/bussiness/apply_order/' + id,
    method: 'get'
  })
}

// 新增apply_order
export function addApply_order(data) {
  return request({
    url: '/bussiness/apply_order',
    method: 'post',
    data: data
  })
}

// 修改apply_order
export function updateApply_order(data) {
  return request({
    url: '/bussiness/apply_order',
    method: 'put',
    data: data
  })
}

// 删除apply_order
export function delApply_order(id) {
  return request({
    url: '/bussiness/apply_order/' + id,
    method: 'delete'
  })
}
