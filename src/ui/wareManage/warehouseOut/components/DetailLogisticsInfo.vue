<template>
  <div class="detail-sap">
    <div class="scroll-wrap" v-if="formData.logistics.length">
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.logistics"
          :key="item.pkId"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.hYDH"
              readonly
              label-width="120"
              label="物流开运单号"
            />
            <van-field
              v-model="item.wLB"
              readonly
              label-width="80"
              label="物流公司"
            />
            <van-field
              v-model="item.sHR"
              readonly
              label-width="100"
              label="实际收货人"
            />
            <van-field
              v-model="item.tELF2"
              readonly
              label-width="120"
              label="实际收货电话"
            />
            <van-field
              v-model="item.sTRAS"
              readonly
              label-width="120"
              label="实际收货地址"
            />
            <van-field
              v-model="item.sJYF"
              readonly
              label-width="80"
              label="实际运费"
            />
            <van-field
              v-model="item.zFWLGS"
              readonly
              label-width="80"
              label="备注"
            />
            <van-cell title="操作行" v-if="hasPkId(item.pkId)">
              <template #right-icon>
                <van-button
                  color="#2394f2"
                  square
                  size="small"
                  type="primary"
                  text="物流轨迹"
                  style="height: 26px; width: 68px"
                  @click="handleLogisticsTrajectory(item)"
                />
              </template>
            </van-cell>
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
    <LogisticsTrajectory ref="logisticsTrajectoryRef" />
  </div>
</template>

<script setup>
  import { ref, computed, watch } from 'vue'
  import LogisticsTrajectory from './LogisticsTrajectory.vue'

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
  const logisticsTrajectoryRef = ref()

  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.hYDH ? item.hYDH : '') +
      (item.sHR ? '-' + item.sHR : '')
    )
  })

  const hasPkId = computed(() => (pkId) => {
    return pkId || pkId == 0
  })

  const handleLogisticsTrajectory = (item) => {
    logisticsTrajectoryRef.value.show(formData.value.wareHsId, item.pkId, )
  }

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
