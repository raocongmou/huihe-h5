<template>
  <van-search
    v-model="wareLocName"
    show-action
    background="#024478"
    :label="label"
    placeholder="请输入搜索关键词"
    class="search"
  >
    <template #action>
      <div @click="handleSearch">查询</div>
    </template>
  </van-search>
</template>

<script>
  export default {
    name: 'PlainSearch',
  }
</script>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: String,
      default: '',
    },
    label: {
      type: String, 
      default: '',
    }
  })

  const emits = defineEmits(['update:modelValue', 'handleSearch'])

  const wareLocName = ref(props.modelValue)

  const handleSearch = () => {
    emits('handleSearch')
  }

  watch(() => wareLocName.value, (val) => {
    emits('update:modelValue', val)
  }, { immediate: true, deep: true })
</script>

<style lang="less">
  .search {
    height: 54px;
    .van-search__action {
      color: #fff !important;
    }
  }
  .van-search__action:active {
    background-color: #024478 !important;
  }
</style>