import request from '@/utils/request'

// 创建数据库保存的指数信息
export function createIndexInfo(data) {
  return request({
    url: '/stock/index-info/create',
    method: 'post',
    data: data
  })
}

// 更新数据库保存的指数信息
export function updateIndexInfo(data) {
  return request({
    url: '/stock/index-info/update',
    method: 'put',
    data: data
  })
}

// 删除数据库保存的指数信息
export function deleteIndexInfo(id) {
  return request({
    url: '/stock/index-info/delete?id=' + id,
    method: 'delete'
  })
}

// 获得数据库保存的指数信息
export function getIndexInfo(id) {
  return request({
    url: '/stock/index-info/get?id=' + id,
    method: 'get'
  })
}

// 获得数据库保存的指数信息分页
export function getIndexInfoPage(params) {
  return request({
    url: '/stock/index-info/page',
    method: 'get',
    params
  })
}
// 导出数据库保存的指数信息 Excel
export function exportIndexInfoExcel(params) {
  return request({
    url: '/stock/index-info/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}