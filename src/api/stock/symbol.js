import request from '@/utils/request'

// 查询股票交易币种配置列表
export function listSymbol(query) {
  return request({
    url: '/bussiness/stock/symbol/list',
    method: 'get',
    params: query
  })
}

// 查询股票交易币种配置详细
export function getSymbol(id) {
  return request({
    url: '/bussiness/stock/symbol/' + id,
    method: 'get'
  })
}

// 新增股票交易币种配置
export function addSymbol(data) {
  return request({
    url: '/bussiness/stock/symbol',
    method: 'post',
    data: data
  })
}

// 修改股票交易币种配置
export function updateSymbol(data) {
  return request({
    url: '/bussiness/stock/symbol',
    method: 'put',
    data: data
  })
}

// 删除股票交易币种配置
export function delSymbol(id) {
  return request({
    url: '/bussiness/stock/symbol/' + id,
    method: 'delete'
  })
}
