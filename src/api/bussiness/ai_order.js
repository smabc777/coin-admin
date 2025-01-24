import request from '@/utils/request'

// 查询ai产品订单列表
export function listAi_order(query) {
  return request({
    url: '/bussiness/ai_order/list',
    method: 'get',
    params: query
  })
}

// 查询ai产品订单详细
export function getAi_order(id) {
  return request({
    url: '/bussiness/ai_order/' + id,
    method: 'get'
  })
}

// 新增ai产品订单
export function addAi_order(data) {
  return request({
    url: '/bussiness/ai_order',
    method: 'post',
    data: data
  })
}

// 修改ai产品订单
export function updateAi_order(data) {
  return request({
    url: '/bussiness/ai_order',
    method: 'put',
    data: data
  })
}

// 删除ai产品订单
export function delAi_order(id) {
  return request({
    url: '/bussiness/ai_order/' + id,
    method: 'delete'
  })
}
