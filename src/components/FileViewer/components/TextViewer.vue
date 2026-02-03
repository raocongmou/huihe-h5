<template>
  <div>
    <iframe :src="url" style="width: 100%; height: calc(100vh - 60px); overflow: auto" />
  </div>
</template>

<script setup>
  defineProps({
    url: {
      type: String,
      default: '',
    },
  })
</script>
