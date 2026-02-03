<template>
  <iframe 
    :src="'/PPTXjs/index.html?file=' + url" 
    style="width: 100%; height: calc(100% - 30px); overflow: auto" 
  />
</template>

<script setup>
  defineProps({
    url: {
      type: String,
      default: ''
    }
  })
</script>