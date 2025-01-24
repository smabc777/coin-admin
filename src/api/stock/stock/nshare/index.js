import request from '@/utils/request'

// 创建新股
export function createSubscribe(data) {
  return request({
    url: '/stock/subscribe/create',
    method: 'post',
    data: data
  })
}

// 更新新股
export function updateSubscribe(data) {
  return request({
    url: '/stock/subscribe/update',
    method: 'put',
    data: data
  })
}

// 删除新股
export function deleteSubscribe(id) {
  return request({
    url: '/stock/subscribe/delete?id=' + id,
    method: 'delete'
  })
}

// 获得新股
export function getSubscribe(id) {
  return request({
    url: '/stock/subscribe/get?id=' + id,
    method: 'get'
  })
}

// 获得新股分页
export function getSubscribePage(params) {
  return request({
    url: '/stock/subscribe/page',
    method: 'get',
    params
  })
}
// 导出新股 Excel
export function exportSubscribeExcel(params) {
  return request({
    url: '/stock/subscribe/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
//修改资金密码
export function updatePrice(data) {
  return request({
    url: '/stock/subscribe/updatePrice',
    method: 'put',
    data: data
  })
}
// 获得新股交易数量
export function getOrderNum(params) {
  return request({
    url: '/stock/subscribe/getOrderNum',
    method: 'get',
    params
  })
}