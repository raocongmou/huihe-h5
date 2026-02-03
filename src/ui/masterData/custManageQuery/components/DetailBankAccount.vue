<template>
  <div class="detail-bank-account">
    <van-collapse v-model="bankIndex" accordion>
      <van-collapse-item
        v-for="(items, index) in formData.bankItems"
        :title="index + 1 + '.  ' + items.bankname"
        :key="items.pkid"
        >
        <van-form>
          <van-field
            label-width="105"
            v-model="items.bankname"
            readonly
            label="银行名称"
          />
          <van-field
            label-width="105"
            v-model="items.accountno"
            readonly
            label="账号"
          />
          <van-field
            label-width="105"
            v-model="items.snapsno"
            readonly
            label="联行号(CNAPS)"
          />
          <FieldSelect 
            v-model="items.banktypeno"
            fieldName="banktypeno"
            readonly
            label-width="60"
            label="银行类别"
            :columns="Storage.get('enumList').banktype"
          />
          <FieldSelect 
            v-model="items.useflag"
            fieldName="useflag"
            readonly
            label-width="60"
            label="使用"
            :columns="useflagList"
          />
          <FieldSelect 
            v-model="items.defaultflag"
            fieldName="defaultflag"
            readonly
            label-width="60"
            label="默认"
            :columns="useflagList"
          />
          <van-field
            label-width="105"
            v-model="items.memo"
            readonly
            label="备注"
          />
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })

  const emits = defineEmits(['update:modelValue'])
  
  const useflagList = [
    { value: 0, label: '否' },
    { value: 1, label: '是' },
  ]
  const formData = ref(props.modelValue)
  const bankIndex = ref(0)

  watch(() => formData.value, (val) => {
    emits('update:modelValue', val)
  }, { deep: true, immediate: true })
</script>

<style lang="less" scoped>
  .detail-bank-account {
    height: auto;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow-y: scroll;
  }
  ::v-deep(.van-field__control--custom) {
    justify-content: end;
    .van-radio--horizontal:nth-child(2) {
      margin-right: 0;
    }
  }
</style>