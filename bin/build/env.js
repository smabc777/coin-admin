const envList = {
  dev: {
    // 生产环境
    NODE_ENV: "production",
    // 平台名
    VUE_APP_ENV: "dev",
    // 页面标题
    VUE_APP_TITLE: "DEV",
    // API
    VUE_APP_BASE_API: "https://admin-api.fzs5.icu",
    // WSS
    VUE_APP_BASE_WSS: "wss://admin-api.fzs5.icu",
  },
  cmmetrics: {
    NODE_ENV: "production",
    VUE_APP_ENV: "cmmetrics",
    VUE_APP_TITLE: "CMMetrics",
    // API
    VUE_APP_BASE_API: "https://admin-api.coinonomy1.com",
    // WSS
    VUE_APP_BASE_WSS: "wss://admin-api.coinonomy1.com",
  }
};

module.exports = { envList };
