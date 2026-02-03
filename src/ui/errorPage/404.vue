<!--
 * @Author: wanzw
 * @Date: 2024-04-23 11:22:46
 * @LastEditors: wanzw
 * @LastEditTime: 2024-05-07 19:57:19
 * @Description: 
 * @FilePath: \h5\src\views\errorPage\404.vue
-->
<template>
  <div class="container">
    <div class="row">
      <div class="col-md-6 align-self-center">
        <h1>404</h1>
        <p>Page Not Found</p>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: '404',
  }
</script>

<style scoped>
  .container {
    position: absolute;
    top: 35%;
    left: 50%;
    transform: translate(-50%, -50%) !important;
    text-align: center;
  }
</style>
