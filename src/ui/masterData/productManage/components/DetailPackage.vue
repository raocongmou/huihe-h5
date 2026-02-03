<template>
  <div class="detail-package">
    <van-form>
      <van-field
        v-model="formData.uom1"
        readonly
        label-width="120"
        label="包装单位"
      />
      <van-field
        v-model="formData.amountPs"
        readonly
        label="装箱率"
        label-class="lable-class"
        label-width="120"
      />
      <van-field
        v-model="formData.amountps1"
        readonly
        label-class="lable-class"
        label-width="120"
        label="20'GP装柜量"
      />
      <van-field
        v-model="formData.amountPs2"
        readonly
        label-class="lable-class"
        label-width="120"
        label="40'GP装柜量"
      />
      <van-field
        v-model="formData.amountPs3"
        readonly
        label-class="lable-class"
        label-width="120"
        label="40'HQ装柜量"
      />

      <van-field
        v-model="formData.amountflag"
        readonly
        label="默认装柜尺寸"
        label-class="lable-class"
        label-width="120"
      />
      <van-field
        v-model="formData.colorC"
        readonly
        type="textarea"
        label="商品包装描述"
        label-class="lable-class"
        label-width="120"
      />
      <van-field
        v-model="formData.measureUOM"
        readonly
        label="包装单位：长、宽、高"
        label-class="lable-class"
        label-width="180"
      />
      <van-field
        v-model="formData.length"
        readonly
        label-width="180"
        label="长"
      />
      <van-field
        v-model="formData.width"
        readonly
        label-width="180"
        label="宽"
      />
      <van-field
        v-model="formData.height"
        readonly
        label="高"
        label-width="180"
      />
      <van-field
        v-model="formData.lengthRate"
        readonly
        label-class="lable-class"
        label-width="180"
        label="标准转换比"
      />
      <van-field
        v-model="formData.volumeUOM"
        label="包装单位：体积"
        readonly
        label-width="180"
      />
      <van-field
        v-model="formData.volume"
        readonly
        label-class="lable-class"
        label-width="180"
        label="体积"
      />
      <van-field
        v-model="formData.volumeRate"
        readonly
        label-width="180"
        label="标准转换比"
      />

      <van-field
        v-model="formData.weightUOM"
        readonly
        label="包装单位：重量"
        label-class="lable-class"
        label-width="180"
      />
      <van-field
        v-model="formData.grossWeight"
        readonly
        label-width="180"
        label="毛重"
      />
      <van-field
        v-model="formData.netWeight"
        readonly
        label-width="180"
        label="净重"
      />
      <van-field
        v-model="formData.weightRate"
        readonly
        label-class="lable-class"
        label-width="180"
        label="标准转换比"
      />
    </van-form>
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
  .detail-package {
    width: 100%;
    position: absolute;
    bottom: 0;
    height: calc(100% - 46px - 54.39px);
    overflow: auto;
  }
</style>