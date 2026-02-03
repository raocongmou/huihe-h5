<template>
  <van-nav-bar 
    :left-arrow="leftArrow" 
    safe-area-inset-top 
    :title="title" 
    @click-left="onClickLeft"
  />
</template>

<script>
  import { inject } from 'vue'

  export default {
    name: 'TitleBar',
  }
</script>

<script setup>
  import { inject } from 'vue'

  defineProps({
    leftArrow: {
      type: Boolean,
      default: true,
    }
  })

  const emits = defineEmits(['onClickLeft'])

  const title = inject(['title'])

  const onClickLeft = () => {
    emits('onClickLeft')
  }
</script>

<style lang="less" scoped>
  :deep(.van-nav-bar__content) {
    height: 30px;
    .van-nav-bar__title {
      font-size: 16px !important;
    }
  }
</style>
