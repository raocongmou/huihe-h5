<template>
  <div class="btns">
    <template v-for="btn in btns">
      <van-button
        v-if="btn.show"
        :key="btn.label"
        :size="btn.size || 'small'"
        :icon="btn.icon"
        :type="btn.type || 'primary'"
        :color="btn.color || '#2394f2'"
        @click="btn.click"
      >
        {{ btn.label }}
      </van-button>
    </template>
  </div>
</template>

<script>
  import { defineComponent } from 'vue'

  export default defineComponent({
    name: 'Button',
  })
</script>

<script setup>
  const props = defineProps({
    btns: {
      type: Array,
      default: () => [],
    },
  })
</script>

<style lang="less" scoped>
  .btns {
    display: flex;
    padding: 10px;
    background-color: #eff3f6;
    justify-content: space-between;
    .van-button {
      flex: 1;
      margin-left: 2px;
      margin-right: 2px;
      &:first-child {
        margin-left: 0;
      }
      &:last-child {
        margin-right: 0;
      }
    }
  }
</style>
