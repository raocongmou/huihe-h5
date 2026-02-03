<template>
  <div style="width: 100%; height: calc(100% - 30px); overflow: auto; position: relative;">
    <viewer class="img-viewer">
      <img :src="url" alt="" />
    </viewer>
</div>
</template>

<script setup>
  defineProps({
    url: {
      type: String,
      default: ''
    }
  })
</script>

<style lang="less" scoped>
  .img-viewer {
    > img {
      width: 0;
    }
  }
</style>