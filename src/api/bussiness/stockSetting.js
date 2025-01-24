import request from "@/utils/request";

export function cleanStockApi(name) {
  return request({
    url: "/bussiness/setting/stock/cleanStock/" + name,
    method: "delete",
  });
}


export function saveStockApi(name) {
  return request({
    url: "/bussiness/setting/stock/saveStock/" + name,
    method: "put",
  });
}

