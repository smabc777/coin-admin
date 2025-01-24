import request from '@/utils/request'

// 创建新股K线数据
export function createSingleKlines(data) {
  return request({
    url: '/stock/singleKlines/create',
    method: 'post',
    data: data
  })
}

// 更新新股K线数据
export function updateSingleKlines(data) {
  return request({
    url: '/stock/singleKlines/update',
    method: 'put',
    data: data
  })
}

// 删除新股K线数据
export function deleteSingleKlines(id) {
  return request({
    url: '/stock/singleKlines/delete?id=' + id,
    method: 'delete'
  })
}

// 获得新股K线数据
export function getSingleKlines(id) {
  return request({
    url: '/stock/singleKlines/get?id=' + id,
    method: 'get'
  })
}

// 获得新股K线数据分页
export function getSingleKlinesPage(params) {
  return request({
    url: '/stock/singleKlines/page',
    method: 'get',
    params
  })
}
// 导出新股K线数据 Excel
export function exportSingleKlinesExcel(params) {
  return request({
    url: '/stock/singleKlines/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}