<template>
  <van-popup
    v-model:show="showPopup"
    closeable
    position="left"
    class="file-viewer"
    :style="{ height: '100%', width: '100%' }"
  >
    <TitleBar title="物流轨迹" @onClickLeft="close" />
    <van-steps direction="vertical" inactive-icon="checked">
      <van-step v-for="(activity, index) in data" :key="index">
        <h4 :class="setSpecialStyle(index)">{{ activity.context }}</h4>
        <p style="color: #969799">{{ activity.ftime }}</p>
      </van-step>
    </van-steps>
  </van-popup>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { getKuaidi100 } from '@/api/newProject/erp.warehouse'

  const showPopup = ref(false)
  const data = ref([])

  const setSpecialStyle = computed(() => (index) => {
    return index === data.value.length - 1 || index === 0 ? 'text-blue' : ''
  })

  const getLogisticsTrajectoryApi = async (wareHsId, pkId) => {
    const res = await getKuaidi100(wareHsId, pkId)
    data.value = res.data.data
  }

  const show = (wareHsId, pkId) => {
    getLogisticsTrajectoryApi(wareHsId, pkId)
    showPopup.value = true
  }

  const close = () => {
    showPopup.value = false
  }

  defineExpose({
    show,
    close,
  })
</script>

<style lang="less">
  .van-popup.van-popup--left.file-viewer {
    .van-popup__close-icon--top-right {
      top: 8px !important;
      right: 8px !important;
    }
  }

  .text-blue {
    color: #3c9cff;
  }

  .van-step__icon--active,
  .van-step__title--active {
    color: #3c9cff;
  }
  .van-step--vertical .van-step__circle-container {
    color: #3c9cff;
  }
</style>
