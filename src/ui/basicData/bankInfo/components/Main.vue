<template>
  <div class="detail-main">
    <van-form>
      <van-field
        ref="bankCodeRef"
        v-model="formData.bankCode"
        required
        :readonly="readonly"
        label-width="105"
        label="银行代码"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="bankCodeRef.focus()"
      />
      <van-field
        ref="banknameabbrRef"
        v-model="formData.banknameabbr"
        required
        :readonly="readonly"
        label-width="105"
        label="简称"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="banknameabbrRef.focus()"
      />
      <van-field
        ref="sznoRef"
        v-model="formData.szno"
        required
        :readonly="readonly"
        label-width="105"
        label="收支号"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="sznoRef.focus()"
      />
      <van-field
        ref="snapsnoRef"
        v-model="formData.snapsno"
        :readonly="readonly"
        label-width="105"
        label="联行号(CNAPS)"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="snapsnoRef.focus()"
      />
      <van-field
        ref="bankNameCRef"
        v-model="formData.bankNameC"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="名称(中)"
        @click-right-icon="bankNameCRef.focus()"
      />
      <van-field
        ref="bankNameERef"
        v-model="formData.bankNameE"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="名称(英)"
        @click-right-icon="bankNameERef.focus()"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { watch, ref, computed } from 'vue'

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
  const formData = ref(props.modelValue)

  const bankCodeRef = ref()
  const banknameabbrRef = ref()
  const sznoRef = ref()
  const snapsnoRef = ref()
  const bankNameCRef = ref()
  const bankNameERef = ref()

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-main {
    height: calc(100vh - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
  ::v-deep(.van-field__control--custom) {
    justify-content: end;
    .van-radio--horizontal:nth-child(2) {
      margin-right: 0;
    }
  }
</style>
