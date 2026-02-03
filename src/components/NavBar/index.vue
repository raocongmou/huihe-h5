<template>
  <van-nav-bar
    safe-area-inset-top
    :title="title"
    :left-arrow="props.showLeft"
    @click-left="onBack"
    @click-right="onClickRight"
  >
    <template #right>
      <van-icon name="setting-o" size="28" color="#EEE" />
    </template>
  </van-nav-bar>

  <van-popup
    v-model:show="showUserSetting"
    position="right"
    :style="{ height: '80%', width: '80%' }"
  >
    <van-form>
      <div class="setting_class">个人中心设置</div>
      <van-field size="56px" readonly name="用户" label="用户" />
      <van-field size="56px" readonly label="当前平台公司" />
      <van-field
        is-link
        v-model="defaultOrgCoName"
        size="56px"
        readonly
        @click="settingOrgCo"
      />
      <van-field
        is-link
        label-width="150px"
        readonly
        @click="clearCache"
        label="清除本地数据缓存"
      />
      <van-field
        is-link
        label-width="150px"
        readonly
        icon-prefix="eixt"
        @click="loginOut"
        label="退出"
      />
    </van-form>
  </van-popup>
  <van-action-sheet
    v-model:show="show"
    :actions="actions"
    :click-overlay="onOver"
    @select="onSelectOrgCo"
    description="请选择平台公司"
    :close-on-click-overlay="false"
  />
</template>

<script>
  export default {
    name: 'NavBar',
  }
</script>

<script setup>
  import { inject, ref, reactive } from 'vue'
  import { useRouter } from 'vue-router'
  import { Dialog, Notify } from 'vant'
  import Storage from '@/utils/storage'
  import { removeToken } from '@/utils/auth'
  import { clearCookie } from '@/utils'
  import { listOrg } from '@/api/newProject/erp.org'
  import {
    setDefaultOrgCoNo,
    setOrgNameAbbr,
    removeDefaultOrgCoNo,
    removeDefaultOrgCoName,
    setDefaultOrgCoName,
    getDefaultOrgCoName,
  } from '@/utils/user.setting'
  import { updateUserDefaultInfo, userMenuList } from '@/api/newProject/user'

  let props = defineProps({
    showLeft: {
      type: Boolean,
      default: true,
    },
    isCanClick: {
      type: Boolean,
      default: true,
    },
  })

  let showUserSetting = ref(false)
  let show = ref(false)
  let defaultOrgCoName = ref('')
  let actions = reactive([])

  // updateLocation
  let title = inject('title')
  const router = useRouter()
  let $emit = defineEmits(['updatePlatform'])

  //点击返回
  const onBack = () => {
    if (props.isCanClick) {
      router.go(-1)
    }
  }
  //
  const onClickRight = () => {
    showUserSetting.value = true
    let org = getDefaultOrgCoName()
    defaultOrgCoName.value = org
  }
  const clearCache = () => {
    Dialog.confirm({
      title: '温馨提示:',
      message: '确定要清除本地数据缓存？',
    })
      .then(() => {
        localStorage.clear()
        clearCookie()
        location.reload()
      })
      .catch((err) => {
        console.log(err)
      })
  }
  const loginOut = () => {
    Storage.clear()
    removeToken()
    removeDefaultOrgCoName()
    removeDefaultOrgCoNo()
    Notify({
      type: 'success',
      message: '退出成功',
    })
    setTimeout(() => {
      router.push({ path: '/login' })
    }, 800)
  }

  const settingOrgCo = async () => {
    let orgActionList = Storage.get('orgCoList')
    if (!orgActionList || orgActionList.length === 0) {
      const respData = await listOrg()
      orgActionList = respData.data.orgDots
      Storage.set('orgCoList', orgActionList)
    }

    for (var i = 0; i < orgActionList.length; i++) {
      var orgActionShow = { name: '', orgCoNo: '' }
      orgActionShow.name = orgActionList[i].orgName
      orgActionShow.orgCoNo = orgActionList[i].orgNo
      actions[i] = orgActionShow
    }
    show.value = true
  }
  const onOver = () => {}

  const onSelectOrgCo = (item) => {
    let newName = item.name
    let oldName = getDefaultOrgCoName()
    if (newName === oldName) {
      show.value = false
      return
    }
    Dialog.confirm({
      title: '切换平台公司',
      message: '当前操作将会切换平台公司,你所做的操作将不会保存!',
    }).then(() => {
      defaultOrgCoName.value = item.name
      let orgAbbrName = ''
      Storage.get('orgCoList').forEach((iten) => {
        console.log(iten, item)
        if (iten.orgNo === item.orgCoNo) {
          orgAbbrName = iten.orgAbbrName
        }
      })
      setDefaultOrgCoName(item.name)
      setDefaultOrgCoNo(item.orgCoNo)
      setOrgNameAbbr(orgAbbrName)
      updateUserDefaultInfo({ orgCoNo: item.orgCoNo, orgName: item.name })
        .then((res) => {
          Notify({
            type: 'success',
            message: `平台公司切换为${item.name}`,
          })
          if (res.code === 0) {
            const url = decodeURIComponent(
              window.location.origin + window.location.pathname
            )
            const hasRedirect = url.indexOf('redirect=/') > 0
            const redirect = hasRedirect
              ? ''
              : (url.indexOf('?') > 0 ? '&' : '?') + 'redirect=/'
            window.location.href = url + redirect
          }
          show.value = false
        })
        .catch((err) => {
          Notify({
            type: 'warning',
            message: '切换平台公司失败,请重试!',
          })
          show.value = false
        })
    })
  }
</script>

<style scoped>
  .setting_class {
    font-size: 22px;
    font-weight: 800;
    padding: 12px;
    display: flex;
    align-items: center;
  }
</style>
