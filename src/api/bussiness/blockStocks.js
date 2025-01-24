import request from '@/utils/request'

// 查询大宗股票列表
export function listDz(query) {
  return request({
    url: '/bussiness/dz/list',
    method: 'get',
    params: query
  })
}

// 查询大宗股票详细
export function getDz(id) {
  return request({
    url: '/bussiness/dz/' + id,
    method: 'get'
  })
}

// 新增大宗股票
export function addDz(data) {
  return request({
    url: '/bussiness/dz',
    method: 'post',
    data: data
  })
}

// 修改大宗股票
export function updateDz(data) {
  return request({
    url: '/bussiness/dz',
    method: 'put',
    data: data
  })
}

// 删除大宗股票
export function delDz(id) {
  return request({
    url: '/bussiness/dz/' + id,
    method: 'delete'
  })
}
