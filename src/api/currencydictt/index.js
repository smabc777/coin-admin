import request from '@/utils/request'

// 创建币种字典
export function createCurrencyDictT(data) {
  return request({
    url: '/stock/currencyDictT/create',
    method: 'post',
    data: data
  })
}

// 更新币种字典
export function updateCurrencyDictT(data) {
  return request({
    url: '/stock/currencyDictT/update',
    method: 'put',
    data: data
  })
}

// 删除币种字典
export function deleteCurrencyDictT(id) {
  return request({
    url: '/stock/currencyDictT/delete?id=' + id,
    method: 'delete'
  })
}

// 获得币种字典
export function getCurrencyDictT(id) {
  return request({
    url: '/stock/currencyDictT/get?id=' + id,
    method: 'get'
  })
}

// 获得币种字典分页
export function getCurrencyDictTPage(params) {
  return request({
    url: '/stock/currencyDictT/page',
    method: 'get',
    params
  })
}
// 导出币种字典 Excel
export function exportCurrencyDictTExcel(params) {
  return request({
    url: '/stock/currencyDictT/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}