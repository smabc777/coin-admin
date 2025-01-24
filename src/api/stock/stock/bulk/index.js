import request from '@/utils/request'

// 创建大宗交易
export function createDz(data) {
    return request({
        url: '/stock/dz/create',
        method: 'post',
        data: data
    })
}

// 更新大宗交易
export function updateDz(data) {
    return request({
        url: '/stock/dz/update',
        method: 'put',
        data: data
    })
}

// 删除大宗交易
export function deleteDz(id) {
    return request({
        url: '/stock/dz/delete?id=' + id,
        method: 'delete'
    })
}

// 获得大宗交易
export function getDz(id) {
    return request({
        url: '/stock/dz/get?id=' + id,
        method: 'get'
    })
}

// 获得大宗交易分页
export function getDzPage(params) {
    return request({
        url: '/stock/dz/page',
        method: 'get',
        params
    })
}

// 导出大宗交易 Excel
export function exportDzExcel(params) {
    return request({
        url: '/stock/dz/export-excel',
        method: 'get',
        params,
        responseType: 'blob'
    })
}
