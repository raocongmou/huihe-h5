<template>
  <div class="detail-version">
    <template v-for="(item, index) in formData.changeList" :key="index">
      <van-form>
        <van-row>
          <van-col span="24">
            <van-field
              label="版本号"
              label-width="68"
              readonly
              v-model="item.docVersion"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="类型"
              label-width="68"
              readonly
              v-model="item.currentVersion"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="版本日期"
              readonly
              label-width="68"
              v-model="item.versionDate"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="操作人"
              v-model="item.empName"
              readonly
              label-width="68"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="审批状态"
              v-model="item.auditStatusName"
              readonly
              label-width="68"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="审批人"
              v-model="item.auditorNo"
              readonly
              label-width="68"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="审批日期"
              v-model="item.auditDate"
              readonly
              label-width="68"
            />
          </van-col>
          <van-col span="24">
            <van-field
              label="变更单"
              v-model="item.docNo"
              readonly
              label-width="68"
            />
          </van-col>
        </van-row>
      </van-form>
    </template>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref({ ...props.modelValue })

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style scoped lang="less">
  .detail-version {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
</style>
