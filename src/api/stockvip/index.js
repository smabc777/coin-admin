import request from '@/utils/request'

// 创建vip股票信息
export function createVip(data) {
  return request({
    url: '/stock/vip/create',
    method: 'post',
    data: data
  })
}

// 更新vip股票信息
export function updateVip(data) {
  return request({
    url: '/stock/vip/update',
    method: 'put',
    data: data
  })
}

// 删除vip股票信息
export function deleteVip(id) {
  return request({
    url: '/stock/vip/delete?id=' + id,
    method: 'delete'
  })
}

// 获得vip股票信息
export function getVip(id) {
  return request({
    url: '/stock/vip/get?id=' + id,
    method: 'get'
  })
}

// 获得vip股票信息分页
export function getVipPage(params) {
  return request({
    url: '/stock/vip/page',
    method: 'get',
    params
  })
}
// 导出vip股票信息 Excel
export function exportVipExcel(params) {
  return request({
    url: '/stock/vip/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}