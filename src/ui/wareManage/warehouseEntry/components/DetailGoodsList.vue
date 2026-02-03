<template>
  <div class="detail-goods-list">
    <div class="scroll-wrap">
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.items"
          :key="item.wareHsMid_1"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.groupNo"
              readonly
              label-width="56"
              label="组号"
            />
            <van-field
              v-model="item.pdtName"
              readonly
              label-width="56"
              label="中文品名"
            />
            <van-field
              v-model="item.specification"
              readonly
              label-width="56"
              label="规格型号"
            />
            <van-field
              v-model="item.lotNo"
              label-width="56"
              label="批号"
            />
            <van-field
              v-model="item.otherRate"
              readonly
              label-width="56"
              label="含量(%)"
            />
            <van-field
              v-model="item.uom"
              readonly
              label-width="56"
              label="销售单位"
            />
            <van-field
              v-model="item.amountPs"
              readonly
              label-width="56"
              label="装箱率"
            />
            <van-field
              v-model="item.inQnttyPiece"
              readonly
              label-width="56"
              label="应入数量"
            />
            <van-field
              v-model="item.recQnttyPiece"
              readonly
              label-width="56"
              label="实入数量"
            />
            <van-field
              v-model="item.unitCostF1"
              readonly
              label-width="85"
              label="外币单价"
            />
            <van-field
              v-model="item.amountFIn1"
              readonly
              label-width="85"
              label="外币金额"
            />
            <van-field
              v-model="item.unitCost"
              readonly
              label-width="85"
              label="含税成本价"
            />
            <van-field
              v-model="item.unitCostNT"
              readonly
              label-width="85"
              label="无税成本价"
              type="number"
            />
            <van-field
              v-model="item.amountRMB"
              readonly
              label-width="85"
              label="含税金额"
            />
            <van-field
              v-model="item.amountRMBNT"
              readonly
              label-width="56"
              label="无税金额"
            />
            <van-field
              v-model="item.payTaxAmount"
              readonly
              label-width="56"
              label="完税金额"
            />
            <van-field
              v-model="item.atr"
              readonly
              label-width="85"
              label="增值税率(%)"
            />
            <van-field
              v-model="item.atrAmount"
              readonly
              label-width="56"
              label="增值税"
            />
            <van-field
              v-model="item.trcAmount"
              readonly
              label-width="85"
              label="消费税"
            />
            <van-field
              v-model="item.trcsAmount"
              readonly
              label-width="85"
              label="关  税"
            />
            <van-field
              v-model="item.orderNo"
              readonly
              label-width="85"
              label="采购合同"
              type="number"
            />
            <van-field
              v-model="item.lbNo"
              readonly
              label-width="85"
              label="提单号"
            />
            <van-field
              v-model="item.orderMid"
              readonly
              label-width="85"
              label="识别码"
            />
            <van-field
              v-model="item.pdtVndNo"
              readonly
              label-width="85"
              label="产品号"
            />
            <van-field
              v-model="item.pdtNameE"
              readonly
              label-width="85"
              label="英文品名"
            />
            <van-field
              v-model="item.wareLoc"
              readonly
              label-width="85"
              label="仓库"
            />
            <van-field
              v-model="item.originalCountry"
              readonly
              label-width="85"
              label="原产地"
            />
            <van-field
              v-model="item.pManuFactory"
              readonly
              label-width="85"
              label="生产厂家"
            />
            <van-field
              v-model="item.ticketNo"
              readonly
              label-width="85"
              label="款号"
            />
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, watch, reactive } from "vue"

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

  const emits = defineEmits(["update:modelValue"])
  const formData = ref({ ...props.modelValue })
  const active = ref(0)
  const setTitle = computed(() => (item, index) => {
    return (
      index + 1 + '.' +
      (item.pdtName ? item.pdtName : '') +
      (item.orderNo ? '-' + item.orderNo : '')
    )
  })

  watch(
    () => formData.value,
    (newVal) => {
      emits("update:modelValue", newVal)
    },
    { deep: true, immediate: true },
  )
</script>

<style lang="less" scoped>
  .detail-goods-list {
    position: relative;
    height: calc(100vh - 46px - 51.98px - 54.39px);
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
      height: calc(100vh - 46px - 51.98px - 54.39px);
      overflow: auto;
      &.active {
        height: calc(100vh - 46px - 51.98px - 54.39px - 31.98px);
      }
    }
  }
</style>