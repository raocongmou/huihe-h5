<!--
 * @Author: wanzw
 * @Date: 2024-04-23 11:22:46
 * @LastEditors: wanzw
 * @LastEditTime: 2024-06-21 09:32:51
 * @Description: 
 * @FilePath: \h5\src\views\login\index.vue
-->
<template>
  <div class="page">
    <div class="page_log">
      <div class="log_img">
        <van-image width="100%" height="100%" :src="`../images/logo.png`" />
      </div>
    </div>
    <div class="page_text">
      <span>以人为本</span>
      <span>以正兴邦</span>
    </div>
    <div class="page_form">
      <form action="">
        <div class="username">
          <div class="user_icon">
            <img :src="`../images/user.png`" alt="" />
          </div>
          <div class="input_text">
            <input
              type="text"
              class="input_user"
              v-model="loginForm.username"
              placeholder="账号"
            />
          </div>
        </div>
        <div class="password">
          <div class="password_icon">
            <img :src="`../images/pwd.png`" alt="" />
          </div>
          <div class="input_text">
            <input
              type="password"
              class="input_pas"
              v-model="loginForm.password"
              placeholder="密码"
            />
          </div>
        </div>
        <div class="form_operate">
          <div>
            <input type="checkbox" style="border-radius: 50%" v-model="check" />
            <span style="color: #cacaca" :class="{ actives: check }">
              记住密码
            </span>
          </div>
          <div>
            <span style="color: #009b4d" @click="forgetPassword">
              忘记密码?
            </span>
          </div>
        </div>
        <div class="submit">
          <van-button
            type="primary"
            size="normal"
            round
            class="submit_btn"
            style="width: 100%"
            color="#009b4d"
            @click="loginClick"
          >
            登 录
          </van-button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
  import { onMounted, ref, reactive } from 'vue'
  import { Toast } from 'vant'
  import { useRouter, useRoute } from 'vue-router'
  import { getPublicKey } from '@/api/newProject/user.js'
  import Storage from '@/utils/storage'
  import { useStore } from 'vuex'
  const store = useStore()
  let loginForm = reactive({
    username: process.env.NODE_ENV === 'development' ? 'yuxuan' : '',
    password: process.env.NODE_ENV === 'development' ? '123456' : '',
    verificationCode: '',
  })
  console.log()
  let check = ref(Storage.get('check') || false)
  let $router = useRouter()
  const route = useRoute()
  const loginClick = () => {
    if (!loginForm.username) return Toast('请输入账号')
    if (!loginForm.password) return Toast('请输入密码')
    getPublicKey().then((res) => {
      let { data } = res
      // 如果当前是
      if (check.value) {
        Storage.set('userInfo', loginForm)
      }
      Storage.set('check', check.value)
      store
        .dispatch('user/login', {
          username: loginForm.username,
          keyId: data.keyId,
          publicKey: data.publicKey,
          password: loginForm.password,
          loginType: '00',
        })
        .then(() => {
          $router.push({ path: '/index' })
          store.dispatch('user/getUserInfos')
        })
    })
  }

  const forgetPassword = () => {
    if (!loginForm.username) return Toast('请输入账号')
    return Toast('当前功能暂未开放')
  }
  onMounted(() => {
    let loginCode = route.query.code
    let loginState = route.query.state
    let loginType = '08'
    if (loginCode && loginState === 'wechatLogin' && loginType === '08') {
      getPublicKey().then((res) => {
        let { data } = res
        let form = {
          keyId: data.keyId,
          publicKey: data.publicKey,
          username: loginCode,
          code: loginCode,
          state: loginState,
          loginType,
        }
        store
          .dispatch('user/login', {
            ...form,
          })
          .then(() => {
            $router.push({ path: '/index' })
            store.dispatch('user/getUserInfos')
          })
      })
    }
  })
</script>

<style scoped lang="less">
  .page {
    background-color: #fff;
    height: 100%;
  }

  .page_log {
    width: 130px;
    height: 147px;
    text-align: center;
    margin: 40px auto 0px auto;
  }
  .page_text {
    width: 150px;
    display: flex;
    justify-content: space-between;
    margin: 30px auto 0px auto;

    span {
      color: #d1d1d1;
      font-size: 16px;
    }
  }

  .page_form {
    width: 260px;
    margin: 20px auto 0px auto;
    .username {
      width: 100%;
      height: 45px;
      display: flex;
      justify-content: space-between;
      margin: 12px 0px;
      border-bottom: 1px solid #ededed;
      .input_text {
        width: 232px;
        height: 45px;
      }
      .input_user {
        width: 232px;
        border: none;
        font-size: 16px;
        padding-left: 10px;
        vertical-align: middle;
      }
      .user_icon {
        width: 18px;
        height: 18px;
        img {
          width: 100%;
          height: 100%;
        }
      }
    }
    .password {
      width: 100%;
      height: 45px;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #ededed;
      .input_text {
        width: 232px;
        height: 45px;
      }
      .input_pas {
        width: 232px;
        border: none;
        font-size: 16px;
        padding-left: 10px;
        vertical-align: middle;
      }
      .password_icon {
        width: 18px;
        height: 18px;
        img {
          width: 100%;
          height: 100%;
        }
      }
    }

    .form_operate {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      margin: 25px 0px;
      input::-webkit-input-placeholder {
        color: #009b4d;
      }
    }
    .submit_btn {
      width: 100%;
      font-size: 16px;
      letter-spacing: 6px;
    }
  }

  .body {
    line-height: 1.6;
    position: relative;
    background-color: #fff;
    font-family: 'Microsoft Yahei', tahoma, arial, 'Hiragino Sans GB';
  }
  input[type='checkbox'] {
    width: 18px;
    height: 18px;
  }
  .actives {
    color: #009b4d !important;
  }
</style>
