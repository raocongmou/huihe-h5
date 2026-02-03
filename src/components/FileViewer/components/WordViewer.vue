<template>
  <Docx 
    :src="url" 
    style="width: 100%; height: calc(100% - 30px); overflow: auto"
  />
</template>

<script setup>
  import Docx from '@vue-office/docx'
  import '@vue-office/docx/lib/index.css'

  defineProps({
    url: {
      type: String,
      default: ''
    }
  })
</script>

<style lang="less" scoped>
  ::v-deep{
    .vue-office-docx-main {
      height: 100%;
    }
    .docx {
      min-height: unset !important;
      height: 100% !important;
    }
  }
</style>