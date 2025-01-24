import request from '@/utils/request'

// 创建日内交易
export function createStockDayTrading(data) {
  return request({
    url: '/t/stock-day-trading/create',
    method: 'post',
    data: data
  })
}

// 更新日内交易
export function updateStockDayTrading(data) {
  return request({
    url: '/t/stock-day-trading/update',
    method: 'put',
    data: data
  })
}

// 删除日内交易
export function deleteStockDayTrading(id) {
  return request({
    url: '/t/stock-day-trading/delete?id=' + id,
    method: 'delete'
  })
}

// 获得日内交易
export function getStockDayTrading(id) {
  return request({
    url: '/t/stock-day-trading/get?id=' + id,
    method: 'get'
  })
}

// 获得日内交易分页
export function getStockDayTradingPage(params) {
  return request({
    url: '/t/stock-day-trading/page',
    method: 'get',
    params
  })
}
// 导出日内交易 Excel
export function exportStockDayTradingExcel(params) {
  return request({
    url: '/t/stock-day-trading/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}