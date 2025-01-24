/**
 * 获取配置
 */
export const _getConfig = (key) => {
  let value = "";
  if (key) {
    value = window.__config[key] || "";
  }
  return value;
};
