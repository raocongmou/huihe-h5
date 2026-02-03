<template>
  <div class="detail-sales-organiz">
    <template v-for="(item, index) in formData.items" :key="index">
      <van-form>
        <van-field
          label="销售组织名称"
          v-model="item.unitname"
          label-width="105"
        />
        <van-field
          label-width="105"
          v-model="item.unitcode"
          readonly
          name="销售组织代码"
          label="销售组织代码"
        />
        <van-field
          label-width="105"
          v-model="item.jhgc"
          name="交货工厂代码"
          label="交货工厂代码"
          readonly
        />
      </van-form>
    </template>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({})
    }
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, {
    immediate: true,
    deep: true,
  })
</script>

<style lang="less" scoped>
  .detail-sales-organiz {
    width: 100%;
    position: absolute;
    bottom: 0;
    height: calc(100% - 46px - 54.39px);
    overflow: auto;
  }
</style>