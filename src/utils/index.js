/**
 * Date: 12/7/20
 */
import JSEncrypt from 'jsencrypt'
export const uuid = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function isIndexView(str) {
  return str === '' || str === '/'
}

// 密码加密
/**
 *
 * @param {*} publickey
 * @param {*} password
 */
export function encryptStr(publickey, password) {
  const jsEncrypt = new JSEncrypt()
  jsEncrypt.setPublicKey(publickey)
  return jsEncrypt.encrypt(password)
}

export function clearCookie() {
  let cookies = document.cookie.split(';')
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i]
    let eqPos = cookie.indexOf('=')
    let name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
    document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
  }
  if (cookies.length > 0) {
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i]
      let eqPos = cookie.indexOf('=')
      let name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
      let domain = location.host.substr(location.host.indexOf('.'))
      document.cookie =
        name +
        '=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' +
        domain
    }
  }
}
