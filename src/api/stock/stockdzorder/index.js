import request from '@/utils/request'

// 创建大宗交易订单
export function createDzOrder(data) {
  return request({
    url: '/stock/dz-order/create',
    method: 'post',
    data: data
  })
}

// 更新大宗交易订单
export function updateDzOrder(data) {
  return request({
    url: '/stock/dz-order/update',
    method: 'put',
    data: data
  })
}

// 删除大宗交易订单
export function deleteDzOrder(id) {
  return request({
    url: '/stock/dz-order/delete?id=' + id,
    method: 'delete'
  })
}

// 获得大宗交易订单
export function getDzOrder(id) {
  return request({
    url: '/stock/dz-order/get?id=' + id,
    method: 'get'
  })
}

export function buyStockDz(data) {
  return request({
    url: '/stock/userPosition/buyStockDz',
    method: 'post',
    data: data
  })
}
export function turnDownStockDz(data) {
  return request({
    url: '/stock/userPosition/turnDownStockDz',
    method: 'post',
    data: data
  })
}


// 获得大宗交易订单分页
export function getDzOrderPage(params) {
  return request({
    url: '/stock/dz-order/page',
    method: 'get',
    params
  })
}
// 导出大宗交易订单 Excel
export function exportDzOrderExcel(params) {
  return request({
    url: '/stock/dz-order/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

// 大宗锁
export function dzlock(data) {
  return request({
    url: '/stock/dz-order/lock',
    method: 'put',
    data: data
  })
}

export function dzbuyCoinDz(data) {
  return request({
    url: '/stock/userPosition/buyCoinDz',
    method: 'post',
    data: data
  })
}
