import request from '@/utils/request'

// 创建汇率
export function createCurrencyRateT(data) {
    return request({
        url: '/stock/currency-rate/create',
        method: 'post',
        data: data
    })
}

// 更新汇率
export function updateCurrencyRateT(data) {
    return request({
        url: '/stock/currency-rate/update',
        method: 'put',
        data: data
    })
}

// 删除汇率
export function deleteCurrencyRateT(id) {
    return request({
        url: '/stock/currency-rate/delete?id=' + id,
        method: 'delete'
    })
}

// 获得汇率
export function getCurrencyRateT(id) {
    return request({
        url: '/stock/currency-rate/get?id=' + id,
        method: 'get'
    })
}

// 获得汇率分页
export function getCurrencyRateTPage(params) {
    return request({
        url: '/stock/currency-rate/page',
        method: 'get',
        params
    })
}

// 导出汇率 Excel
export function exportCurrencyRateTExcel(params) {
    return request({
        url: '/stock/currency-rate/export-excel',
        method: 'get',
        params,
        responseType: 'blob'
    })
}
// 获取币种列表
export function currencyDictTpage(params) {
    return request({
        url: '/stock/currencyDictT/page',
        method: 'get',
        params
    })
}
//修改积分

export function updatePoint(data) {
    return request({
        url: '/stock/user/updatePoint',
        method: 'put',
        data: data
    })
}
