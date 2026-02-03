<template>
  <div class="detail-main">
    <van-form>
      <van-field
        v-model="formData.pdtNo1"
        readonly
        label-width="120"
        name="商品编码"
        label="商品编码"
      />
      <van-field
        v-model="formData.pdtcodeC"
        readonly
        label-width="120"
        name="海关编码"
        label="海关编码"
      />
      <van-field
        v-model="formData.licensNo"
        readonly
        label-width="120"
        name="附加码"
        label="附加码"
      />
      <van-field
        v-model="formData.inputDate"
        readonly
        label-width="120"
        name="登记日期"
        label="登记日期"
      />
      <van-field
        v-model="formData.pdtNameC"
        readonly
        label-width="120"
        name="品名(中文)"
        label="品名(中文)"
      />
      <van-field
        v-model="formData.pdtNameE"
        readonly
        label-width="120"
        name="品名(英文)"
        label="品名(英文)"
      />
      <van-field
        v-model="formData.specificationC"
        readonly
        label-width="120"
        label="商品规格(中文)"
      />
      <van-field
        v-model="formData.specificationE"
        readonly
        label-width="120"
        label="商品规格(英文)"
      />
      <van-field
        v-model="formData.packColor"
        readonly
        label-width="120"
        label="证件名称"
      />
      <van-field
        v-model="formData.hl"
        readonly
        label-width="120"
        label="含量(%)"
      />
      <van-field
        v-model="formData.licensclass"
        readonly
        label-width="120"
        label="登记证类型"
      />
      <FieldSelect 
        v-model="formData.impExp"
        fieldName="impExp"
        label="采购标识"
        :columns="impExpList"
      />
      <van-field
        v-model="formData.fl1"
        readonly
        label-width="120"
        label="第一级分类"
      />

      <van-field
        v-model="formData.fl2"
        readonly
        label-width="120"
        label="第二级分类"
      />

      <van-field
        v-model="formData.fl3"
        readonly
        label-width="120"
        label="第三级分类"
      />

      <van-field
        v-model="formData.fl4"
        readonly
        label-width="120"
        label="第四级分类"
      />

      <van-field
        v-model="formData.fl5"
        readonly
        label-width="120"
        label="第五级分类"
      />
      <van-field
        v-model="formData.descriptionE"
        readonly
        label-width="120"
        label="商品说明(英文)"
      />
      <van-field
        v-model="formData.descriptionC"
        readonly
        label-width="120"
        label="商品说明(中文)"
      />

      <van-field
        v-model="formData.sbys"
        readonly
        label-width="120"
        label="申报要素"
      />

      <van-field
        v-model="formData.remark"
        readonly
        label-width="120"
        label="备注"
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
  const impExpList = [
    { value: 'E', label: '自制生产' },
    { value: 'F', label: '外部采购' },
    { value: 'X', label: '两种类型采购' },
  ]

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, {
    immediate: true,
    deep: true,
  })
</script>

<style lang="less" scoped>
  .detail-main {
    width: 100%;
    position: absolute;
    bottom: 0;
    height: calc(100% - 46px - 54.39px);
    overflow: auto;
  }
</style>