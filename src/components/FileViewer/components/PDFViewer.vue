<template>
  <div id="pdf" style="width: 100%; height: calc(100% - 30px);"></div>
</template>
<script setup>
  import Pdfh5 from 'pdfh5'
  import 'pdfh5/css/pdfh5.css'
  import { onMounted } from 'vue'

  const props = defineProps({
    url: {
      type: String, 
      default: '',
    },
  })

  onMounted(() => {
    new Pdfh5('#pdf', {
      pdfurl: props.url,
      goto: 1,
    })
  })
</script>