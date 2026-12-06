// 更新检测功能已关闭：此模块不再向 GitHub / npm / jsdelivr / gitee / stsky 等
// 任何版本信息源发起请求。保留导出只是为了不破坏仍可能存在的引用。
export const getVersionInfo = async() => {
  throw new Error('update check is disabled')
}
