<template>
  <div class="detail-goods">
    <van-collapse
      v-model="pdtItemsActiveIndex"
      accordion
    >
      <van-collapse-item
        v-for="(item, index) in formData.items"
        :key="index"
        :name="index"
        :title="item.pdtNamee"
        >
        <van-form label-width="150">
          <van-field
            v-model="item.orderNo"
            label="出口定单号"
            readonly
            input-align="left"
          />
          <van-field
            v-model="item.licensclass"
            label="销售类型"
            readonly
            input-align="left"
          />
          <van-field
            v-model="item.pdtno1"
            label="商品编码"
            readonly
            input-align="left"
          />
          <van-field
            v-model="item.pdtCodec"
            label="海关编码"
            readonly
            input-align="left"
          />
          <van-field
            v-model="item.pdtNamee"
            label="商品名称(英文)"
            readonly
            input-align="left"
          />
          <van-field
            readonly
            v-model="item.descriptione"
            label="申报要素"
            input-align="left"
          />
          <van-field
            v-model="item.hl"
            readonly
            label="含量(%)"
            input-align="left"
          />
          <van-field
            v-model="item.uom"
            readonly
            label="销售单位"
            input-align="left"
          />
          <van-field
            v-model="item.unitprice"
            readonly
            label="销售单价"
            input-align="left"
          />
          <van-field
            v-model="item.unitpriceCny"
            readonly
            label="销售单价(CNY)"
            input-align="left"
          />
          <van-field
            v-model="item.quatity"
            readonly
            label="销售数量"
            input-align="left"
          />
          <van-field
            v-model="item.subprice"
            readonly
            label="销售金额"
            input-align="left"
          />
          <van-field
            v-model="item.subpriceCny"
            readonly
            label="销售金额(CNY)"
            input-align="left"
          />
          <van-field
            v-model="item.pieces"
            readonly
            label="件数"
            input-align="left"
          />
          <van-field
            v-model="item.netweighsum"
            readonly
            label="总净重(KG)"
            input-align="left"
          />
          <van-field
            v-model="item.grossweighsum"
            readonly
            label="总毛重(KG)"
            input-align="left"
          />
          <van-field
            v-model="item.pmanufactory"
            readonly
            label="货源地"
            input-align="left"
          />
          <van-field
            v-model="item.zhengmian"
            readonly
            label="征免"
            input-align="left"
          />
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const pdtItemsActiveIndex = ref(0)

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-goods {
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
    position: absolute;
    bottom: 0;
  }
</style>