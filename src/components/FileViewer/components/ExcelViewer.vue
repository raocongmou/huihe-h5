<template>
  <Excel 
    :src="url" 
    style="width: 100%; height: calc(100% - 30px); overflow: auto"
  />
</template>

<script setup>
  import Excel from '@vue-office/excel'
  import '@vue-office/excel/lib/index.css'

  defineProps({
    url: {
      type: String,
      default: ''
    }
  })
</script>