import request from '@/utils/request'

// 创建用户新股申购
export function createUserStockSubscribe(data) {
    return request({
        url: '/stock/user-stock-subscribe/create',
        method: 'post',
        data: data
    })
}

// 更新用户新股申购
export function updateUserStockSubscribe(data) {
    return request({
        url: '/stock/user-stock-subscribe/update',
        method: 'put',
        data: data
    })
}

// 删除用户新股申购
export function deleteUserStockSubscribe(id) {
    return request({
        url: '/stock/user-stock-subscribe/delete?id=' + id,
        method: 'delete'
    })
}

// 获得用户新股申购
export function getUserStockSubscribe(id) {
    return request({
        url: '/stock/user-stock-subscribe/get?id=' + id,
        method: 'get'
    })
}

// 获得用户新股申购分页
export function getUserStockSubscribePage(params) {
    return request({
        url: '/stock/user-stock-subscribe/page',
        method: 'get',
        params
    })
}

// 导出用户新股申购 Excel
export function exportUserStockSubscribeExcel(params) {
    return request({
        url: '/stock/user-stock-subscribe/export-excel',
        method: 'get',
        params,
        responseType: 'blob'
    })
}


// 转持仓
export function setpositionapi(data) {
    return request({
        url: '/stock/user-stock-subscribe/position',
        method: 'post',
        data: data
    })
}
// 资金划转
export function settransAmountapi(data) {
    return request({
        url: '/stock/user-stock-subscribe/transAmount',
        method: 'put',
        data: data
    })
}
