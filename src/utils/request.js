/*
 * @Author: wanzw
 * @Date: 2024-04-23 11:22:46
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-16 19:37:44
 * @Description:
 * @FilePath: \h5\src\utils\request.js
 */
/**
 * Date: 12/7/20
 */

import axios from 'axios'
import { Toast, Notify } from 'vant'
import { getToken, removeToken } from '@/utils/auth'
import {
  removeDefaultOrgCoNo,
  removeDefaultOrgCoName,
} from '@/utils/user.setting.js'
import Router from '@/router'
import Storage from './storage'

const baseUrl = process.env.VUE_APP_BASE_URL || ''
const apiPath = process.env.VUE_APP_BASE_API || '' // 本地代理才能使用到的

const service = axios.create({
  baseURL: baseUrl + apiPath, // api的base_url
  timeout: 60 * 1000, // request timeout 60s
})

// request interceptor
service.interceptors.request.use(
  (config) => {
    startLoading()
    if (getToken()) {
      config.headers['Authorization'] = 'Bearer ' + getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
    }
    // config.headers['webDevice'] = 'h5'
    config.headers['Cache-Control'] = 'no-cache'
    return config
  },
  (error) => {
    endLoading()
    console.error(error)
    Promise.reject(error)
  }
)

let loading

function startLoading() {
  loading = Toast.loading({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0,
  })
}

function endLoading() {
  loading.clear()
}

service.interceptors.response.use(
  (response) => {
    endLoading()
    if (response.config.url.includes('api/ftcsp-erp/erpFile/report')) {
      return response
    }

    if (response.config.url.includes('api/ftcsp-erp/erpFile/down')) {
      return response
    }

    const res = response.data || {}

    if (res.code === 0) {
      return res
    } else if (
      res.code === 500 ||
      res.code === 501 ||
      res.code === 502 ||
      res.code === 503 ||
      res.code === 504
    ) {
      Notify({ type: 'danger', message: res.msg })
      return
    } else {
      if (res.code == 1190) {
        Storage.clear()
        removeToken()
        removeDefaultOrgCoName()
        removeDefaultOrgCoNo()
        setTimeout(() => {
          Router.push({ path: '/login' })
        }, 800)
      } else {
        Notify({ type: 'danger', message: res.msg })
        return
      }
      if (res.data) {
        Notify({ type: 'danger', message: res?.msg + '：' + res.data })

        return
      }
      return Promise.reject(res.msg || res)
    }
  },
  (error) => {
    console.log('interceptors', error)
    endLoading()
    let response = error.response || {}
    let message = '网络异常'
    // 断网情况，会没有statusText
    let data = response.data
    console.log(error)
    if (response.status === 401) {
      removeToken()
      Router.push('/index')
      return
    }
    if (response.statusText) {
      message = response.statusText + ':' + response.status
    }
    if (data) {
      message = data.data
    }

    Notify({ type: 'danger', message: message })
    return Promise.reject(error)
  }
)

export default service
