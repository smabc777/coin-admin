import request from '@/utils/request'

// 创建用户持仓


// 更新用户持仓
export function updateUserPosition(data) {
  return request({
    url: '/stock/user-position/update',
    method: 'put',
    data: data
  })
}

// 删除用户持仓
export function deleteUserPosition(data) {
  return request({
    url: '/stock/userPosition/delete',
    method: 'delete',
    params: data
  })
}

// 获得用户持仓
export function getUserPosition(id) {
  return request({
    url: '/stock/user-position/get?id=' + id,
    method: 'get'
  })
}

// 持仓统计
export function getUserpageData(params) {
  return request({
    url: '/stock/userPosition/pageData',
    method: 'get',
    params
  })
}
export function pageHistoryData(params) {
  return request({
    url: '/stock/userPosition/pageHistoryData',
    method: 'get',
    params
  })
}
// 获得用户持仓分页
export function getUserPositionPage(params) {
  return request({
    url: '/stock/userPosition/page',
    method: 'get',
    params
  })
}
export function pageHistory(params) {
  return request({
    url: '/stock/userPosition/pageHistory',
    method: 'get',
    params
  })
}
export function positionsell(data) {
  return request({
    url: '/stock/userPosition/sell',
    method: 'post',
    params: data,
    // headers: {
    //     'Content-Type': 'application/x-www-form-urlencoded'
    // },
  })
}

export function positionlock(data) {
  return request({
    url: '/stock/userPosition/updateIsLock',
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

// 资金入款

export function getuserAmtUpdate(data) {
  return request({
    url: '/stock/user-funds-t/userAmtUpdate',
    method: 'post',
    data: data
  })
}
// 查询用户信息
export function getuserlist(params) {
  return request({
    url: '/stock/user/get',
    method: 'get',
    params
  })
}


export function getByGid(params) {
  return request({
    url: '/stock/getByGid',
    method: 'get',
    params
  })
}



export function postbuy(data) {
  return request({
    url: '/stock/userPosition/buy',
    method: 'post',
    data: data
  })
}
export function priceUpdate(data) {
  return request({
    url: '/stock/userPosition/priceUpdate',
    method: 'post',
    data: data
  })
}



export function reject(data) {
  return request({
    url: '/stock/userPosition/reject',
    method: 'put',
    data: data
  })
}



export function getstockList(params) {
  return request({
    url: '/common/stockList',
    method: 'get',
    params
  })
}

export function userPositionbuy(data) {
  return request({
    url: '/stock/userPosition/buy',
    method: 'post',
    data: data
  })
}




export function adminWTPage(params) {
  return request({
    url: '/stock/userPosition/adminWTPage',
    method: 'get',
    params: params
  })
}
export function wtRejectPosition(data) {
  return request({
    url: '/stock/userPosition/wtRejectPosition',
    method: 'post',
    data: data
  })
}

export function wtupdate(data) {
  return request({
    url: `/stock/userPosition/updateSell?positionSn=${data.positionSn}`,
    method: 'post',
    data: data
  })


}


export function wtupdateput(data) {
  return request({
    url: `/stock/userPosition/update?positionSn=${data.positionSn}`,
    method: 'put',
    data: data
  })


}






