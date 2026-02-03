// initial state
import { setToken } from '@/utils/auth'
import { setStorage, removeStorage } from '@/utils/storage'
import { getUserInfo } from '@/api/newProject/user'
import { login } from '@/api/newProject/user.js'
import { setCookie } from '@/utils/user.setting'
import { encryptStr } from '@/utils/index'

const state = () => ({
  userToken: null,
  userInfo: null,
  loginInfo: null,
})

// getters
const getters = {
  userInfo: (state, getters) => {
    return state.userInfo
  },
  userToken: (state, getters) => {
    return state.userToken
  },
}

// actions
const actions = {
  async saveUser({ commit, state }, userInfo) {
    commit('setUserToken', userInfo.token)
    commit('setUserInfo', userInfo)
  },

  login({ commit }, userInfo) {
    const {
      username,
      password = '',
      keyId,
      publicKey,
      loginType,
      code = '',
      state = '',
    } = userInfo
    return new Promise((resolve, reject) => {
      if (loginType != '08') {
        login({
          username: username.trim(),
          privateKeyId: keyId,
          password: encryptStr(publicKey, password),
          loginType,
        })
          .then((response) => {
            let token = response.data.token
            commit('setUserToken', token)
            setToken(token)
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      } else {
        console.log('loginType', loginType, code, state, keyId)
        login({
          username,
          privateKeyId: keyId,
          loginType,
          code,
          state,
        })
          .then((response) => {
            let token = response.data.token
            commit('setUserToken', token)
            setToken(token)
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      }
    })
  },

  // 获取用户信息
  getUserInfos({ commit }) {
    return new Promise((resolve, reject) => {
      getUserInfo()
        .then(async (res) => {
          setCookie('loginInfo', res.data)
          commit('SET_USER', res.data)
          resolve(res)
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  loginByOauth({ commit }, userInfo) {
    const { code, state } = userInfo
    return new Promise((resolve, reject) => {
      oauthUser({ code: code.trim(), state: state })
        .then((response) => {
          const { data } = response
          console.log(data)
          commit('setUserToken', data)
          setToken(data)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },
}

// mutations
const mutations = {
  setUserToken(state, userToken) {
    state.userToken = userToken
  },
  setUserInfo(state, userInfo) {
    state.userInfo = userInfo
  },
  SET_USER: (state, userInfo) => {
    state.loginInfo = userInfo
  },
}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
}
