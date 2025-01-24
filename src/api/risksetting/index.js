import request from '@/utils/request'

// 创建用户持仓
// getProductSetting: '/api/admin/getProductSetting.do', // 产品配置回显
//     productupdate: '/admin/product/update.do', // 产品配置修改
//     admingetSetting: '/api/admin/getSetting.do', // 股票风控配置回显
//     setupdate: '/admin/set/update.do', // 股票风控配置修改
//     admingetIndexSetting: '/api/admin/getIndexSetting.do', // 指数风控配置回显
//     siteindexupdate: '/admin/site/index/update.do', // 指数风控配置修改
//     admingetFuturesSetting: '/api/admin/getFuturesSetting.do', // 期货风控配置回显
//     sitefuturesupdate: '/admin/site/futures/update.do', // 期货风控配置修改
//     admingetSiteSpreadList: '/api/admin/getSiteSpreadList.do', // 获取点差列表
//     adminaddSiteSpread: '/api/admin/addSiteSpread.do', // 添加点差
//     adminupdateSiteSpread: '/api/admin/updateSiteSpread.do' // 修改点差


// 获取产品设置
export function getProductSetting(data) {
    return request({
        url: '/stock/siteProduct/page',
        method: 'get',

    })
}
// 获取股票风险设置
export function admingetSetting(data) {
    return request({
        url: '/stock/siteSetting/page',
        method: 'get',

    })
}


// 设置产品配置
export function productupdate(params) {
    return request({
        url: '/stock/siteProduct/update',
        method: 'put',
        data: params
    })
}

// 股票风险设置
export function setupdate(data) {
    return request({
        url: '/stock/siteSetting/update',
        method: 'put',
        data: data
    })
}

// 导出用户持仓 Excel
export function exportUserPositionExcel(params) {
    return request({
        url: '/stock/user-position/export-excel',
        method: 'get',
        params,
        responseType: 'blob'
    })
}


// 股票风险设置
export function infoupdate(data) {
    return request({
        url: '/stock/site-info/list',
        method: 'post',
        data: data
    })
}
// 获取设置列表
export function sitegetInfo() {
    return request({
        url: '/stock/site-info/list',
        method: 'post',
    })
}
// 设置个人基础
export function setinfoupdate(data) {
    return request({
        url: '/stock/site-info/update',
        method: 'post',
        data: data
    })
}
