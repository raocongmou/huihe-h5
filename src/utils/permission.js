/*
 * @Author: wanzw
 * @Date: 2024-04-23 11:22:46
 * @LastEditors: wanzw
 * @LastEditTime: 2024-05-08 21:50:13
 * @Description:
 * @FilePath: \h5\src\utils\permission.js
 */
/**
 * Date:2020/12/23
 * Desc:
 */
import router from '../router'
import store from '@/store'
import { getToken } from '@/utils/auth' // get token from cookie
import Storage from '@/utils/storage'

// 直接放行
const whiteList = ['/index', '/', '/login', '/404']

router.beforeEach(async (to, from, next) => {
  //TODO  判断当前本地是否存在 token  如果存在，可以跳转。如果不存在，则需要 定位到/login 界面上
  /// 应该判断，当前当前是否有token ，如果不存在，则需要 跳转到 登录页面 。如果存在，则过
  /// 由于当前的系统中，并不需要除了login 以外的 其他的页面，需要无权限访问的。
  let hasToken = getToken()
  if (hasToken) {
    if (!store.state.user.loginInfo) {
      store.dispatch('user/getUserInfos')
    }
    if (to.path === '/login' || to.path === '/') {
      next({ path: '/index' })
    } else {
      let index = whiteList.findIndex((item) => item === to.path)
      if (index !== -1) {
        next()
      } else {
        // getExactValue(to.path)?next():next({path:'/404'})
        next()
      }
    }
  } else {
    if (to.path === '/login') {
      next()
    } else {
      next({ path: '/login' })
    }
  }
})

// update title
router.afterEach((to) => {
  document.title = (to.meta && to.meta.title) || ''
})

//判断跳转有没有权限
function getExactValue(path) {
  let falsg = Boolean
  let list = Storage.get('menuList')
  if (list && list.length > 0) {
    let arr = []
    list.forEach((item) => {
      arr = arr.concat(item.children)
    })
    let index = arr.findIndex((item) => item.url === path)
    falsg = index !== -1 ? true : false
  } else {
    falsg = false
  }
  console.log('falsg', falsg)
  return falsg
}
