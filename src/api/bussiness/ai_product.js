import request from '@/utils/request'

// 查询AI产品列表
export function listAi_product(query) {
  return request({
    url: '/bussiness/ai_product/list',
    method: 'get',
    params: query
  })
}

// 查询AI产品详细
export function getAi_product(id) {
  return request({
    url: '/bussiness/ai_product/' + id,
    method: 'get'
  })
}

// 新增AI产品
export function addAi_product(data) {
  return request({
    url: '/bussiness/ai_product',
    method: 'post',
    data: data
  })
}

// 修改AI产品
export function updateAi_product(data) {
  return request({
    url: '/bussiness/ai_product',
    method: 'put',
    data: data
  })
}

// 删除AI产品
export function delAi_product(id) {
  return request({
    url: '/bussiness/ai_product/' + id,
    method: 'delete'
  })
}
