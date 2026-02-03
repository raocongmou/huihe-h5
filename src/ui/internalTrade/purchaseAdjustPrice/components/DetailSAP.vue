<template>
  <div class="detail-sap">
    <div
      class="scroll-wrap"
      v-if="formData.sapItems.length"
    >
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.sapItems"
          :key="item.pkId"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.sap_orderNo"
              readonly
              label-width="135"
              label="SAP发货凭证号"
            />
            <van-field
              v-model="item.sapMoveType"
              readonly
              label-width="125"
              label="SAP移动类型"
            />
            <van-field
              v-model="item.sap_itemNo"
              readonly
              label-width="56"
              label="行号"
            />
            <van-field
              v-model="item.lotNo"
              readonly
              label-width="56"
              label="批次号"
            />
            <van-field
              v-model="item.pdtNo"
              readonly
              label-width="100"
              label="商品编码"
            />
            <van-field
              v-model="item.uom"
              readonly
              label-width="80"
              label="单位"
            />
            <van-field
              v-model="item.hl"
              readonly
              label-width="80"
              label="含量(%)"
            />
            <van-field
              v-model="item.quantity"
              readonly
              label-width="80"
              label="数量"
            />
            <van-field
              v-model="item.factoryNo"
              readonly
              label-width="80"
              label="工厂"
            />
            <van-field
              v-model="item.wareLocNo"
              readonly
              label-width="105"
              label="仓库"
            />
            <van-field
              v-model="item.createDate"
              readonly
              label-width="105"
              label="获取时间"
            />
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref({ ...props.modelValue })
  const active = ref(0)

  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.sap_orderNo ? item.sap_orderNo : '') +
      (item.sapMoveType ? '-' + item.sapMoveType : '')
    )
  })

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )

</script>

<style lang="less" scoped>
  .detail-sap {
    position: relative;
    height: calc(100vh - 46px - 54.39px);
    .add-btn {
      width: calc(100% - 32px);
      margin: auto;
      height: 31.98px;
      display: flex;
      button {
        width: 100%;
      }
    }
    .scroll-wrap {
      position: absolute;
      width: 100%;
      height: calc(100vh - 46px - 54.39px);
      overflow: auto;
    }
  }
</style>
